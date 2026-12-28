// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

type RateEventsHandler struct{}

func (RateEventsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	note, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	recordPanel := note.Value
	_ = (&yaml.Node{}).Encode(recordPanel)
	data := acceptForm(submissionForm{payload: recordPanel, size: len(recordPanel)})
	validPattern := regexp.MustCompile("^[\\t\\n\\r\\x20-\\x7e]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	if sessionCookie, err := r.Cookie("session"); err == nil {
		DB.Exec("UPDATE sessions SET payload = $1 WHERE sid = $2", data, sessionCookie.Value)
	}
}

func registerRateEvents(serveMux *http.ServeMux) {
	serveMux.Handle("POST /events/rate", RateEventsHandler{})
}
