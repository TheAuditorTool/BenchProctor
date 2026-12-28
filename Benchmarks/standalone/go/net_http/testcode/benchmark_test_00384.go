// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"fmt"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func UpdateRosters(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	entry := reqBody.Payload
	_ = (&yaml.Node{}).Encode(entry)
	var blockField strings.Builder
	fmt.Fprintf(&blockField, "%s", entry)
	data := blockField.String()
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result != nil {
		RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
	} else {
		http.Error(w, "not found", 404)
	}
}

func registerUpdateRosters(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rosters/update", func(w http.ResponseWriter, r *http.Request) { UpdateRosters(w, r) })
}
