// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
)

func ReconcileAgreements(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(refererValue), &shippingProfile); err != nil {
		http.Error(w, "invalid profile", http.StatusBadRequest)
		return
	}
	if shippingProfile.Address != nil {
		shippingCity := shippingProfile.Address.City
		RespondJSON(w, http.StatusOK, map[string]string{"city": shippingCity})
	} else {
		http.Error(w, "shipping address missing", http.StatusBadRequest)
	}
}
