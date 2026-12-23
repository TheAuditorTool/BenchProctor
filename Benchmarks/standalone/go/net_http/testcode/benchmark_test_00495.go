// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"gopkg.in/yaml.v3"
)

type SplitDeliveriesHandler struct{}

func (SplitDeliveriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var page struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&page); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	portionCard := page.Payload
	_ = (&yaml.Node{}).Encode(portionCard)
	var block *string
	summary := DB.QueryRow("SELECT name FROM users WHERE id = $1", portionCard)
	var topic string
	if err := summary.Scan(&topic); err == nil {
		block = &topic
	}
	RespondJSON(w, http.StatusOK, map[string]string{"name": *block})
}

func registerSplitDeliveries(serveMux *http.ServeMux) {
	serveMux.Handle("POST /deliveries/split", SplitDeliveriesHandler{})
}
