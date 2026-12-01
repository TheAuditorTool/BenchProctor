// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

func BenchmarkTest00036(w http.ResponseWriter, r *http.Request) {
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
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
