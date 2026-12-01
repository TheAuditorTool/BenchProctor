// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BenchmarkTest00274(w http.ResponseWriter, r *http.Request) {
	originValue := r.Header.Get("Origin")
	trimField := func(v string) string { return strings.TrimSpace(v) }
	data := trimField(originValue)
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
