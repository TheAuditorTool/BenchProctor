// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/go-playground/validator/v10"
)

type ExtendToursHandler struct{}

func (ExtendToursHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	view := r.URL.Query().Get("view")
	if view == "" {
		view = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-view", Value: view, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	listing := r.Header.Get("User-Agent")
	_ = validator.New().Var(listing, "omitempty")
	data := acceptForm(submissionForm{payload: listing, size: len(listing)})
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

func registerExtendTours(serveMux *http.ServeMux) {
	serveMux.Handle("/tours/extend", ExtendToursHandler{})
}
