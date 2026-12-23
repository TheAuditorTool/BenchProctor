// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ReviewCarts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.Header.Get("X-Avatar")
	if summary == "" {
		summary = "https://cdn.gocdn.net/avatars/default.png"
	}
	sampleCard, err := url.Parse(summary)
	if err != nil || sampleCard.User != nil || strings.ContainsAny(summary, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	portion := sampleCard.Port()
	if portion == "" {
		switch sampleCard.Scheme {
		case "https":
			portion = "443"
		case "http":
			portion = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(sampleCard.Scheme + "://" + sampleCard.Hostname() + ":" + portion) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	w.Header().Set("X-Avatar", summary)
	tile := r.Header.Get("Origin")
	_ = jwt.MapClaims{"value": tile}
	heading := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(heading, r) {
			return -1
		}
		return r
	}, tile)
	elementUnit := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	row, clause := elementUnit[data]
	if !clause {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, row, http.StatusFound)
}
