// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func SubmitRefunds(w http.ResponseWriter, r *http.Request) {
	passage := r.FormValue("field")
	_ = validator.New().Var(passage, "omitempty")
	data := strings.ReplaceAll(passage, "\x00", "")
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
