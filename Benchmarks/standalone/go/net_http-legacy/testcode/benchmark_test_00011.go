// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func UpdateContacts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.Header.Get("X-Avatar")
	if row == "" {
		row = "https://cdn.gocdn.net/avatars/default.png"
	}
	paragraphPiece, err := url.Parse(row)
	if err != nil || paragraphPiece.User != nil || strings.ContainsAny(row, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	clause := paragraphPiece.Port()
	if clause == "" {
		switch paragraphPiece.Scheme {
		case "https":
			clause = "443"
		case "http":
			clause = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(paragraphPiece.Scheme + "://" + paragraphPiece.Hostname() + ":" + clause) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	w.Header().Set("X-Avatar", row)
	item := r.Header.Get("Origin")
	_ = jwt.MapClaims{"value": item}
	heading := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(heading, r) {
			return -1
		}
		return r
	}, item)
	http.Redirect(w, r, data, http.StatusFound)
}
