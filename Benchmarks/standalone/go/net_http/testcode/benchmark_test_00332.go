// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ArchiveContacts(w http.ResponseWriter, r *http.Request) {
	section := r.FormValue("field")
	_ = validator.New().Var(section, "omitempty")
	data := strings.ReplaceAll(section, "\x00", "")
	sessionCookie := &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
