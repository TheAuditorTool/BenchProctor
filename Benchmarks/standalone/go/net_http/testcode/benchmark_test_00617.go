// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
)

type BatchTenantsHandler struct{}

func (BatchTenantsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	channel := r.Header.Get("X-Channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Host-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	passage := r.Header.Get("Accept")
	var data string
	if len(passage) > 0 {
		data = passage
	} else {
		data = "default"
	}
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerBatchTenants(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tenants/batch", BatchTenantsHandler{})
}
