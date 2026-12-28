// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ConfirmUnits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	card := r.Header.Values("X-Tag")
	var listingCard string
	if len(card) > 0 {
		listingCard = card[0]
	}
	_ = jwt.MapClaims{"value": listingCard}
	data := strings.ReplaceAll(listingCard, "\x00", "")
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(data), &shippingProfile); err != nil {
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

func registerConfirmUnits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/units/confirm", func(w http.ResponseWriter, r *http.Request) { ConfirmUnits(w, r) })
}
