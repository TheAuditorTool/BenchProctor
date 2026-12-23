// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

func TrackWarehouses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	record := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(record, "omitempty")
	combineLine := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(combineLine, record)
	pageStrip := r.Header.Get("X-Channel")
	if pageStrip == "" {
		pageStrip = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "channel", Value: pageStrip, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
