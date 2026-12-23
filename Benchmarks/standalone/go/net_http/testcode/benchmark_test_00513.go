// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

func ReserveBookings(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	draft := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(draft, r) {
			return -1
		}
		return r
	}, fieldValue)
	entryCard := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	content := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	portion, err := content.Post(entryCard, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	portion.Body.Close()
	if portion.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
