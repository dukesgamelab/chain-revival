extends SceneTree


func _initialize() -> void:
	call_deferred("_run")


func _check(ok: bool, message: String) -> bool:
	if not ok:
		push_error(message)
		quit(1)
	return ok


func _run() -> void:
	if not _check(change_scene_to_file("res://scenes/mode_select.tscn") == OK, "Main menu must load"):
		return
	await process_frame
	await process_frame
	var menu := current_scene
	var legacy := OS.get_cmdline_user_args().has("--legacy-offline") and OS.has_feature("editor")
	for name in ["SinglePlayerButton", "SurvivalModeButton", "OfflineQuickButton", "OfflineQuickAiButton"]:
		var button := menu.find_child(name, true, false) as Button
		if not _check(button != null and button.visible == legacy, "Incorrect legacy visibility: " + name):
			return
	var tutorial := menu.find_child("TutorialButton", true, false) as Button
	var multiplayer := menu.find_child("MultiplayerButton", true, false) as Button
	if not _check(tutorial != null and tutorial.is_visible_in_tree(), "Tutorial must remain visible"):
		return
	if not _check(multiplayer != null and multiplayer.is_visible_in_tree(), "Multiplayer must remain visible"):
		return
	var buttons: Array = menu.get("_solo_buttons")
	if not _check(buttons.size() == 2 and buttons[0].is_visible_in_tree() and buttons[1].is_visible_in_tree(),
		"Both online modes must be visible in the menu"):
		return
	var selected := -1
	if OS.get_cmdline_user_args().has("--test-survival"):
		selected = 0
	elif OS.get_cmdline_user_args().has("--test-ai"):
		selected = 1
	if selected >= 0:
		buttons[selected].pressed.emit()
		var choice: AcceptDialog
		for node in menu.get_children():
			if node is AcceptDialog and node.title == buttons[selected].text:
				choice = node
				break
		if not _check(choice != null, "The signed-out mode button must offer guest access"):
			return
		choice.custom_action.emit("guest")
		var deadline := Time.get_ticks_msec() + 15000
		while Time.get_ticks_msec() < deadline:
			if current_scene != null and current_scene.scene_file_path == "res://scenes/main.tscn":
				var net := root.get_node("NetworkClient")
				var expected := "ff_farm_survival" if selected == 0 else "ff_farm"
				if not _check(net.is_guest_match() and net.last_snapshot.get("mapId") == expected,
					"The guest selection must launch the requested server map"):
					return
				net.send_leave_match()
				break
			await process_frame
		if not _check(current_scene != null and current_scene.scene_file_path == "res://scenes/main.tscn",
			"Timed out waiting for online gameplay"):
			return
	print("Online-default menu passed (legacy=%s, mode=%d)." % [legacy, selected])
	quit()
