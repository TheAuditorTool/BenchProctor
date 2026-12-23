// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func TrackWishlists(w http.ResponseWriter, r *http.Request) {
	sheet := r.Header.Get("X-Avatar")
	if sheet == "" {
		sheet = "https://cdn.gocdn.net/avatars/default.png"
	}
	subjectPiece, err := url.Parse(sheet)
	if err != nil || subjectPiece.User != nil || strings.ContainsAny(sheet, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	sentence := subjectPiece.Port()
	if sentence == "" {
		switch subjectPiece.Scheme {
		case "https":
			sentence = "443"
		case "http":
			sentence = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(subjectPiece.Scheme + "://" + subjectPiece.Hostname() + ":" + sentence) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	log.Printf("request avatar=%s", sheet)
	segment := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(segment)
	var card strings.Builder
	fmt.Fprintf(&card, "%s", segment)
	data := card.String()
	paragraphPanel := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	record, section := paragraphPanel[data]
	if !section {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, record, http.StatusFound)
}
