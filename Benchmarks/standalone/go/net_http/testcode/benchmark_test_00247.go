// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type DuplicateInspectionsHandler struct{}

func (DuplicateInspectionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	outline := r.Header.Get("User-Agent")
	_ = validator.New().Var(outline, "omitempty")
	data := strings.ReplaceAll(outline, "\x00", "")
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

func registerDuplicateInspections(serveMux *http.ServeMux) {
	serveMux.Handle("POST /inspections/duplicate", DuplicateInspectionsHandler{})
}
