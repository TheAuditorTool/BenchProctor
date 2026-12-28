// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func UpdateFulfillments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	view := r.URL.Query().Get("view")
	if view == "" {
		view = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-view", Value: view, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	card := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(card, "omitempty")
	data, _ := strings.CutPrefix(card, "\ufeff")
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUpdateFulfillments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/fulfillments/update", func(w http.ResponseWriter, r *http.Request) { UpdateFulfillments(w, r) })
}
