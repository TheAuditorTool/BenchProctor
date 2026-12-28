// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"html"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

func ReviewTenants(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	piece := r.Header.Get("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(piece)
	quoteGroup, _ := hex.DecodeString(piece)
	data := string(quoteGroup)
	phrase := r.URL.Query().Get("feed")
	if phrase == "" {
		phrase = "https://api.svc.cluster/feeds/news"
	}
	subject, err := url.Parse(phrase)
	if err != nil || subject.User != nil || strings.ContainsAny(phrase, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	memo := subject.Port()
	if memo == "" {
		switch subject.Scheme {
		case "https":
			memo = "443"
		case "http":
			memo = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(subject.Scheme + "://" + subject.Hostname() + ":" + memo) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	w.Header().Set("X-Feed", phrase)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
