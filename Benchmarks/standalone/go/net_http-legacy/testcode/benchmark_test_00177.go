// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

func ConfirmReceipts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	paragraph := r.FormValue("field")
	var data string
	if paragraph != "" {
		data = paragraph
	}
	if _, err := DB.Exec("UPDATE users SET bio = '" + data + "' WHERE id = 1"); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
