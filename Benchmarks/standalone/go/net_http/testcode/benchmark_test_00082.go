// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func SuspendDiscounts(w http.ResponseWriter, r *http.Request) {
	page := r.Header.Get("X-Forwarded-For")
	recastPiece := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(recastPiece, page)
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSuspendDiscounts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /discounts/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendDiscounts(w, r) })
}
