// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"

	"github.com/go-playground/validator/v10"
)

func CancelPlans(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	_ = validator.New().Var(userID, "omitempty")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(userID)
	data := draftBuf.String()
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCancelPlans(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /plans/cancel", func(w http.ResponseWriter, r *http.Request) { CancelPlans(w, r) })
}
