// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/go-playground/validator/v10"
)

func ArchiveSubscriptions(w http.ResponseWriter, r *http.Request) {
	segment := r.URL.Query().Get("id")
	_ = validator.New().Var(segment, "omitempty")
	var data string
	if len(segment) > 0 {
		data = segment
	} else {
		data = "default"
	}
	slotLeaf := r.URL.Query().Get("locale")
	if slotLeaf == "" {
		slotLeaf = "en_US"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-locale", Value: slotLeaf, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerArchiveSubscriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /subscriptions/archive", func(w http.ResponseWriter, r *http.Request) { ArchiveSubscriptions(w, r) })
}
