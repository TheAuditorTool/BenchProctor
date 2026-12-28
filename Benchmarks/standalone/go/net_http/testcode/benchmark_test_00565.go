// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

type SummarizeTrainingsHandler struct{}

func (SummarizeTrainingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	memo := r.Header.Get("Referer")
	_ = validator.New().Var(memo, "omitempty")
	itemPage := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(itemPage, r) {
			return -1
		}
		return r
	}, memo)
	channel := r.URL.Query().Get("channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Host-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	w.Header().Add("Set-Cookie", sessionCookie.String())
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeTrainings(serveMux *http.ServeMux) {
	serveMux.Handle("POST /trainings/summarize", SummarizeTrainingsHandler{})
}
