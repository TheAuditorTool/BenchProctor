// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func PinReceipts(w http.ResponseWriter, r *http.Request) {
	section := r.Header.Get("X-Avatar")
	if section == "" {
		section = "https://cdn.gocdn.net/avatars/default.png"
	}
	outlineLeaf, err := url.Parse(section)
	if err != nil || outlineLeaf.User != nil || strings.ContainsAny(section, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	sentence := outlineLeaf.Port()
	if sentence == "" {
		switch outlineLeaf.Scheme {
		case "https":
			sentence = "443"
		case "http":
			sentence = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(outlineLeaf.Scheme + "://" + outlineLeaf.Hostname() + ":" + sentence) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	log.Printf("request avatar=%s", section)
	headerValue := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(headerValue)
	data := strings.Join(strings.FieldsFunc(headerValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
