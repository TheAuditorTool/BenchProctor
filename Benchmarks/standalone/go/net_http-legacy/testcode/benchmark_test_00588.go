// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"net/http"

	"gopkg.in/yaml.v3"
)

func RestoreStores(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	entry, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	titleBlock := entry.Value
	_ = (&yaml.Node{}).Encode(titleBlock)
	tile, _ := base64.StdEncoding.DecodeString(titleBlock)
	data := string(tile)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result == nil {
		sheet := "anonymous"
		result = &sheet
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}

func registerRestoreStores(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/stores/restore", func(w http.ResponseWriter, r *http.Request) { RestoreStores(w, r) })
}
