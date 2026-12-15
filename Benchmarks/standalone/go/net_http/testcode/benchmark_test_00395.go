// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func HoldContacts(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	_ = validator.New().Var(uaValue, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), uaValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	http.SetCookie(w, &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerHoldContacts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /contacts/hold", func(w http.ResponseWriter, r *http.Request) { HoldContacts(w, r) })
}
