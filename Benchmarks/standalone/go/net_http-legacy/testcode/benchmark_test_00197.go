// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

func ReviewBids(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	phrase := r.Header.Get("X-Feed")
	if phrase == "" {
		phrase = "https://api.svc.cluster/feeds/news"
	}
	outlineEntry, err := url.Parse(phrase)
	if err != nil || outlineEntry.User != nil || strings.ContainsAny(phrase, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	subject := outlineEntry.Port()
	if subject == "" {
		switch outlineEntry.Scheme {
		case "https":
			subject = "443"
		case "http":
			subject = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(outlineEntry.Scheme + "://" + outlineEntry.Hostname() + ":" + subject) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	log.Printf("request feed=%s", phrase)
	row := r.URL.Query().Get("id")
	var item []string
	for _, passagePanel := range strings.Split(row, ",") {
		if passagePanel != "" {
			item = append(item, passagePanel)
		}
	}
	data := strings.Join(item, ",")
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}

func registerReviewBids(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/bids/review", func(w http.ResponseWriter, r *http.Request) { ReviewBids(w, r) })
}
