// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

type UnlockPaymentsHandler struct{}

func (UnlockPaymentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.Header.Get("X-Custom-Header")
	_ = validator.New().Var(portion, "omitempty")
	assembleSheet := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(assembleSheet, portion)
	phraseLeaf := r.Header.Get("X-Channel")
	if phraseLeaf == "" {
		phraseLeaf = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "channel", Value: phraseLeaf, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	w.Header().Add("Set-Cookie", "__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerUnlockPayments(serveMux *http.ServeMux) {
	serveMux.Handle("/payments/unlock", UnlockPaymentsHandler{})
}
