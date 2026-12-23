// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReserveGrants(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("Origin")
	_ = validator.New().Var(section, "omitempty")
	data := strings.Join(strings.FieldsFunc(section, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Secure-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReserveGrants(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /grants/reserve", func(w http.ResponseWriter, r *http.Request) { ReserveGrants(w, r) })
}
