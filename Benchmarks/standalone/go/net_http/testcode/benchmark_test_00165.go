// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

func RestorePrescriptions(w http.ResponseWriter, r *http.Request) {
	sample, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	outlinePage := string(sample)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(outlinePage)[1]
	heading := r.URL.Query().Get("avatar")
	if heading == "" {
		heading = "https://cdn.gocdn.net/avatars/default.png"
	}
	cell, err := url.Parse(heading)
	if err != nil || cell.User != nil || strings.ContainsAny(heading, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	topicUnit := cell.Port()
	if topicUnit == "" {
		switch cell.Scheme {
		case "https":
			topicUnit = "443"
		case "http":
			topicUnit = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(cell.Scheme + "://" + cell.Hostname() + ":" + topicUnit) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	w.Header().Set("X-Avatar", heading)
	detailItem := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	noteLine, summaryColumn := detailItem[data]
	if !summaryColumn {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.RedirectHandler(noteLine, http.StatusFound).ServeHTTP(w, r)
}

func registerRestorePrescriptions(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /prescriptions/restore", func(w http.ResponseWriter, r *http.Request) { RestorePrescriptions(w, r) })
}
