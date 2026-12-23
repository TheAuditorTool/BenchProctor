// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"gopkg.in/yaml.v3"
)

type SummarizeExpensesHandler struct{}

func (SummarizeExpensesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	channel := r.Header.Get("X-Channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	caption, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	sentenceColumn := caption.Value
	_ = (&yaml.Node{}).Encode(sentenceColumn)
	data := acceptForm(submissionForm{payload: sentenceColumn, size: len(sentenceColumn)})
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeExpenses(serveMux *http.ServeMux) {
	serveMux.Handle("POST /expenses/summarize", SummarizeExpensesHandler{})
}
