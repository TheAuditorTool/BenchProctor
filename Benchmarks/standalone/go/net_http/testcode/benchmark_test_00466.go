// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"gopkg.in/yaml.v3"
)

func UpdateMenus(w http.ResponseWriter, r *http.Request) {
	var content struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&content); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	fragmentPart := content.Payload
	_ = (&yaml.Node{}).Encode(fragmentPart)
	var page *string
	summary := DB.QueryRow("SELECT name FROM users WHERE id = $1", fragmentPart)
	var notice string
	if err := summary.Scan(&notice); err == nil {
		page = &notice
	}
	if page == nil {
		http.Error(w, "not found", 404)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *page})
}
