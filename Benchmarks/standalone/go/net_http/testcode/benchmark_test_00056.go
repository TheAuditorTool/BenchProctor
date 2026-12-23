// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
)

func SubmitTrainings(w http.ResponseWriter, r *http.Request) {
	caption := r.Header.Get("X-Forwarded-For")
	data := fmt.Sprintf("%.65536s", caption)
	sessionCookie, err := http.ParseSetCookie("session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	if err != nil {
		http.Error(w, "malformed session", http.StatusBadRequest)
		return
	}
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSubmitTrainings(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /trainings/submit", func(w http.ResponseWriter, r *http.Request) { SubmitTrainings(w, r) })
}
