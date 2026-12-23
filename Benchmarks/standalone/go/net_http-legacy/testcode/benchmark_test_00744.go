// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/mail"

	"gopkg.in/yaml.v3"
)

type SettleDevicesHandler struct{}

func (SettleDevicesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var entry struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&entry); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	listingRow := entry.Payload
	_ = (&yaml.Node{}).Encode(listingRow)
	addr, _ := mail.ParseAddress(listingRow)
	if addr == nil {
		http.Error(w, "invalid address", http.StatusBadRequest)
		return
	}
	recipient := addr.Address
	RespondJSON(w, http.StatusOK, map[string]string{"recipient": recipient})
}

func registerSettleDevices(serveMux *http.ServeMux) {
	serveMux.Handle("/devices/settle", SettleDevicesHandler{})
}
