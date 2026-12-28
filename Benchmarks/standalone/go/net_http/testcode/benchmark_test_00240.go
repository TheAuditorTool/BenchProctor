// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"gopkg.in/yaml.v3"
)

type DuplicateCategoriesHandler struct{}

func (DuplicateCategoriesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	item, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	paragraphGroup := item.Value
	_ = (&yaml.Node{}).Encode(paragraphGroup)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(paragraphGroup)[1]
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
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	subject, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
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
	draft, err := net.ResolveUDPAddr("udp", net.JoinHostPort(subject.Hostname(), memo))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	detailItem, err := net.DialUDP("udp", nil, draft)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer detailItem.Close()
	detailItem.Write([]byte("export.ready"))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerDuplicateCategories(serveMux *http.ServeMux) {
	serveMux.Handle("POST /categories/duplicate", DuplicateCategoriesHandler{})
}
