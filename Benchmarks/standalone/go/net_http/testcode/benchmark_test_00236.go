// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type ReconcileInspectionsHandler struct{}

func (ReconcileInspectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	title := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(title)
	partLine := strings.NewReplacer("\x00", "").Replace
	data := partLine(title)
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result == nil {
		http.Error(w, "not found", 404)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *result})
}

func registerReconcileInspections(serveMux *http.ServeMux) {
	serveMux.Handle("POST /inspections/reconcile", ReconcileInspectionsHandler{})
}
