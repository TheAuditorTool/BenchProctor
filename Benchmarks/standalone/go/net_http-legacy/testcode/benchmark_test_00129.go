// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"net/http"

	"gopkg.in/yaml.v3"
)

func SplitMenus(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	tile, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	noteLot := tile.Value
	_ = (&yaml.Node{}).Encode(noteLot)
	clause, _ := base64.StdEncoding.DecodeString(noteLot)
	data := string(clause)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}

func registerSplitMenus(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/menus/split", func(w http.ResponseWriter, r *http.Request) { SplitMenus(w, r) })
}
