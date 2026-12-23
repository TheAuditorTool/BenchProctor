// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func ReopenQuotes(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var piece struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&piece); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	rowTile := piece.Payload
	_ = (&yaml.Node{}).Encode(rowTile)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(rowTile)[1]
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(data), &shippingProfile); err != nil {
		http.Error(w, "invalid profile", http.StatusBadRequest)
		return
	}
	shippingCity := shippingProfile.Address.City
	RespondJSON(w, http.StatusOK, map[string]string{"city": shippingCity})
}
