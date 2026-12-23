// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func RankMenus(w http.ResponseWriter, r *http.Request) {
	block := r.Header.Get("X-Forwarded-Host")
	_ = validator.New().Var(block, "omitempty")
	var shippingProfile struct {
		Address *struct {
			City string `json:"city"`
		} `json:"address"`
	}
	if err := json.Unmarshal([]byte(block), &shippingProfile); err != nil {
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

func registerRankMenus(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /menus/rank", func(w http.ResponseWriter, r *http.Request) { RankMenus(w, r) })
}
