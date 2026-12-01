// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"
)

func BenchmarkTest00297(w http.ResponseWriter, r *http.Request) {
	refererValue := r.Header.Get("Referer")
	relayPrefix := ""
	if len(refererValue) > 0 {
		relayPrefix = strings.ToLower(refererValue[:1])
	}
	var data string
	switch relayPrefix {
	case "h":
		data = refererValue
	case "f":
		data = refererValue
	default:
		data = refererValue
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	trustedSettings.Store("partner_callback_host", processed)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
