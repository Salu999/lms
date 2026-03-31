// Copyright (c) 2026, lms and contributors
// For license information, please see license.txt

frappe.ui.form.on("Leave Application", {
	refresh(frm) {
        if(!frm.is_new()) {
            frm.add_custom_button(__("Open"), function() {
                frm.doc.status = "Open";
                frm.save();
            });
        }
	},
});