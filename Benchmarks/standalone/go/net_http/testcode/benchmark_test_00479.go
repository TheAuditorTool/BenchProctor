// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/go-playground/validator/v10"
)

func ConfirmWorkorders(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	_ = validator.New().Var(refererValue, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(refererValue)[1]
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Host-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
