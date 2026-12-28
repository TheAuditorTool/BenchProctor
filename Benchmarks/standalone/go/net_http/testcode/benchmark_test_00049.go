// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

type PauseQuotesHandler struct{}

func (PauseQuotesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	view := r.Header.Get("X-View")
	if view == "" {
		view = "summary"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-view", Value: view, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sample := r.Header.Get("User-Agent")
	_ = validator.New().Var(sample, "omitempty")
	data := fmt.Sprintf("%.65536s", sample)
	sessionCookie, err := http.ParseSetCookie("session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	if err != nil {
		http.Error(w, "malformed session", http.StatusBadRequest)
		return
	}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPauseQuotes(serveMux *http.ServeMux) {
	serveMux.Handle("POST /quotes/pause", PauseQuotesHandler{})
}
