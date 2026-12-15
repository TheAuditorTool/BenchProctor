// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

func DetailItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	refererValue := r.Header.Get("Referer")
	_ = validator.New().Var(refererValue, "omitempty")
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(refererValue)
	w.Header().Add("Set-Cookie", "__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDetailItineraries(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/itineraries/detail", func(w http.ResponseWriter, r *http.Request) { DetailItineraries(w, r) })
}
