// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CancelItineraries(w http.ResponseWriter, r *http.Request) {
	var listing struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&listing); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	blockField := listing.Payload
	_ = validator.New().Var(blockField, "omitempty")
	subject := strings.Split(blockField, ",")
	for i, caption := range subject {
		subject[i] = strings.TrimSpace(caption)
	}
	data := strings.Join(subject, ",")
	channel := r.URL.Query().Get("channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Secure-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
