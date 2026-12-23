// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

type PriceVenuesHandler struct{}

func (PriceVenuesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	clause := r.Header.Get("X-Forwarded-For")
	_ = jwt.MapClaims{"value": clause}
	data, err := strconv.Unquote(clause)
	if err != nil {
		data = clause
	}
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

func registerPriceVenues(serveMux *http.ServeMux) {
	serveMux.Handle("/venues/price", PriceVenuesHandler{})
}
