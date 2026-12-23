// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PinTenants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	element := r.Header.Get("Origin")
	_ = validator.New().Var(element, "omitempty")
	var sheetLot []string
	for _, caption := range strings.Split(element, ",") {
		if caption != "" {
			sheetLot = append(sheetLot, caption)
		}
	}
	data := strings.Join(sheetLot, ",")
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPinTenants(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/tenants/pin", func(w http.ResponseWriter, r *http.Request) { PinTenants(w, r) })
}
