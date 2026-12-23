// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/mail"

	"gopkg.in/yaml.v3"
)

type SettleItinerariesHandler struct{}

func (SettleItinerariesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var text struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&text); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	elementBlock := text.Payload
	_ = (&yaml.Node{}).Encode(elementBlock)
	addr, _ := mail.ParseAddress(elementBlock)
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerSettleItineraries(serveMux *http.ServeMux) {
	serveMux.Handle("/itineraries/settle", SettleItinerariesHandler{})
}
