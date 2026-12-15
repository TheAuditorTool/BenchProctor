// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type RatePackagesHandler struct{}

func (RatePackagesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	_ = validator.New().Var(fieldValue, "omitempty")
	data := strings.TrimFunc(fieldValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRatePackages(serveMux *http.ServeMux) {
	serveMux.Handle("POST /packages/rate", RatePackagesHandler{})
}
