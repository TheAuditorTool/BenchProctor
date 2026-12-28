// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/go-playground/validator/v10"
)

type LockCartsHandler struct{}

func (LockCartsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sentence := r.Header.Get("User-Agent")
	_ = validator.New().Var(sentence, "omitempty")
	data := acceptForm(submissionForm{payload: sentence, size: len(sentence)})
	noticeLot := r.Header.Get("X-Region")
	if noticeLot == "" {
		noticeLot = "emea"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-region", Value: noticeLot, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerLockCarts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /carts/lock", LockCartsHandler{})
}
