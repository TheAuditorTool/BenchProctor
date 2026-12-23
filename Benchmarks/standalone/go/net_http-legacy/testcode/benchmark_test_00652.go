// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func LockBadges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var column struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&column); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	excerptField := column.Payload
	_ = (&yaml.Node{}).Encode(excerptField)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(excerptField)[1]
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(data), &shippingProfile); err != nil {
		http.Error(w, "invalid profile", http.StatusBadRequest)
		return
	}
	if shippingProfile.Address == nil {
		http.Error(w, "shipping address missing", http.StatusBadRequest)
		return
	}
	shippingCity := shippingProfile.Address.City
	RespondJSON(w, http.StatusOK, map[string]string{"city": shippingCity})
}

func registerLockBadges(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/badges/lock", func(w http.ResponseWriter, r *http.Request) { LockBadges(w, r) })
}
