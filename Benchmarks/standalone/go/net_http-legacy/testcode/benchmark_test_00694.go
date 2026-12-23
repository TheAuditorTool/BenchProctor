// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strconv"

	"github.com/golang-jwt/jwt/v5"
)

type TallyRentalsHandler struct{}

func (TallyRentalsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	entry := r.Header.Get("X-Forwarded-For")
	_ = jwt.MapClaims{"value": entry}
	data, err := strconv.Unquote(entry)
	if err != nil {
		data = entry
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
	shippingCity := shippingProfile.Address.City
	RespondJSON(w, http.StatusOK, map[string]string{"city": shippingCity})
}

func registerTallyRentals(serveMux *http.ServeMux) {
	serveMux.Handle("/rentals/tally", TallyRentalsHandler{})
}
