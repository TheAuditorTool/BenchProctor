// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func PrioritizeTimesheets(w http.ResponseWriter, r *http.Request) {
	var caption struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&caption); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	contentPart := caption.Payload
	_ = validator.New().Var(contentPart, "omitempty")
	section := strings.Split(contentPart, ",")
	for i, fragment := range section {
		section[i] = strings.TrimSpace(fragment)
	}
	data := strings.Join(section, ",")
	channel := r.URL.Query().Get("channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerPrioritizeTimesheets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /timesheets/prioritize", func(w http.ResponseWriter, r *http.Request) { PrioritizeTimesheets(w, r) })
}
