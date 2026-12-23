// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ShowTerms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	clause := r.Header.Get("Origin")
	_ = jwt.MapClaims{"value": clause}
	var phraseLeaf bytes.Buffer
	phraseLeaf.WriteString(clause)
	data := phraseLeaf.String()
	row := r.URL.Query().Get("landing")
	if row == "" {
		row = "home"
	}
	heading := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	item, panelExtent := heading[row]
	if !panelExtent {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request landing=%s", item)
	parsedURL, err := url.Parse(data)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(data, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	originPort := parsedURL.Port()
	if originPort == "" {
		switch parsedURL.Scheme {
		case "https":
			originPort = "443"
		case "http":
			originPort = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	http.Redirect(w, r, data, http.StatusFound)
}
