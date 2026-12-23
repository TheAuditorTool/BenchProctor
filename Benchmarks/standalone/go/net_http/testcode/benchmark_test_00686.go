// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"gopkg.in/yaml.v3"
)

type ActivateTicketsHandler struct{}

func (ActivateTicketsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	channel := r.Header.Get("X-Channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(w, &http.Cookie{Name: "__Secure-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	passage, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	entryLine := passage.Value
	_ = (&yaml.Node{}).Encode(entryLine)
	data := acceptForm(submissionForm{payload: entryLine, size: len(entryLine)})
	http.SetCookie(w, &http.Cookie{Name: "__Secure-session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerActivateTickets(serveMux *http.ServeMux) {
	serveMux.Handle("POST /tickets/activate", ActivateTicketsHandler{})
}
