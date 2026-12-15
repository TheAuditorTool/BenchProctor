// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func HoldMemberships(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	data := fmt.Sprintf("%.65536s", fieldValue)
	w.Header().Add("Set-Cookie", "__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldMemberships(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /memberships/hold", func(w http.ResponseWriter, r *http.Request) { HoldMemberships(w, r) })
}
