// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type PrioritizeContractsHandler struct{}

func (PrioritizeContractsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	headerValue := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	data, unquoteErr := strconv.Unquote(headerValue)
	if unquoteErr != nil {
		data = headerValue
	}
	sessionCookie := &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeContracts(serveMux *http.ServeMux) {
	serveMux.Handle("/contracts/prioritize", PrioritizeContractsHandler{})
}
