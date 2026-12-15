// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/go-playground/validator/v10"
)

func SettleGuests(w http.ResponseWriter, r *http.Request) {
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	http.SetCookie(w, &http.Cookie{Name: "session", Value: headerValue, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettleGuests(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /guests/settle", func(w http.ResponseWriter, r *http.Request) { SettleGuests(w, r) })
}
