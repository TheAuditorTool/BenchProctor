// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"
)

func SummarizeAppointments(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", tagHeader)
	data := relayBuilder.String()
	http.SetCookie(w, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeAppointments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /appointments/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeAppointments(w, r) })
}
