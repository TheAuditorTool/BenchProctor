// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func BenchmarkTest00285(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	relayPrefix := ""
	if len(cookieValue) > 0 {
		relayPrefix = strings.ToLower(cookieValue[:1])
	}
	var data string
	switch relayPrefix {
	case "h":
		data = cookieValue
	case "f":
		data = cookieValue
	default:
		data = cookieValue
	}
	trustedSettings.Store("partner_callback_host", data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
