// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"regexp"
	"strings"
)

func BenchmarkTest00273(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	relayPrefix := ""
	if len(uaValue) > 0 {
		relayPrefix = strings.ToLower(uaValue[:1])
	}
	var data string
	switch relayPrefix {
	case "h":
		data = uaValue
	case "f":
		data = uaValue
	default:
		data = uaValue
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	processed := data
	redisClient.HSet(context.Background(), "session:"+ctxString(r, ctxKeyUser), map[string]any{"display_name": processed, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
