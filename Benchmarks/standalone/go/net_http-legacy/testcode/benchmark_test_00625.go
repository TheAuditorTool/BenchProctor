// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"

	"github.com/golang-jwt/jwt/v5"
)

type ApproveUnitsHandler struct{}

func (ApproveUnitsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	refererValue := r.Header.Get("Referer")
	_ = jwt.MapClaims{"value": refererValue}
	data, _ := url.QueryUnescape(refererValue)
	log.Printf("User action: %s", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerApproveUnits(serveMux *http.ServeMux) {
	serveMux.Handle("/units/approve", ApproveUnitsHandler{})
}
