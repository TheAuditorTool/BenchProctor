// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func ShowContacts(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = validator.New().Var(userID, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), userID)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerShowContacts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /contacts/show", func(w http.ResponseWriter, r *http.Request) { ShowContacts(w, r) })
}
