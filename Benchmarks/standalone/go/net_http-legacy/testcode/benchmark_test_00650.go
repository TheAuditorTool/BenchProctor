// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

type RestoreTermsHandler struct{}

func (RestoreTermsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fieldValue := r.FormValue("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(fieldValue)[1]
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

func registerRestoreTerms(serveMux *http.ServeMux) {
	serveMux.Handle("/terms/restore", RestoreTermsHandler{})
}
