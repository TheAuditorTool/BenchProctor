// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func ResumeTransfers(w http.ResponseWriter, r *http.Request) {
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
	shippingCity := shippingProfile.Address.City
	RespondJSON(w, http.StatusOK, map[string]string{"city": shippingCity})
}

func registerResumeTransfers(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /transfers/resume", func(w http.ResponseWriter, r *http.Request) { ResumeTransfers(w, r) })
}
