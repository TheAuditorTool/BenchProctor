// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

func CancelPickups(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	var fields []string
	for _, field := range strings.Split(authHeader, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	sessionCookie, err := http.ParseSetCookie("session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	if err != nil {
		http.Error(w, "malformed session", http.StatusBadRequest)
		return
	}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerCancelPickups(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /pickups/cancel", func(w http.ResponseWriter, r *http.Request) { CancelPickups(w, r) })
}
