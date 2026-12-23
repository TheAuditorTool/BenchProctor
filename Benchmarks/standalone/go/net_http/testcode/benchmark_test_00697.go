// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

func ReservePositions(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	record := strings.Split(userID, ",")
	data := strings.Join(record, " ")
	draftItem := r.URL.Query().Get("landing")
	if draftItem == "" {
		draftItem = "home"
	}
	section := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	sheet, draft := section[draftItem]
	if !draft {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request landing=%s", sheet)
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
