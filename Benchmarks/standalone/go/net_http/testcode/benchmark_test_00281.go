// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strings"
)

type SummarizeOrdersHandler struct{}

func (SummarizeOrdersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	content := r.Header.Get("X-Forwarded-Host")
	var data string
	if len(content) > 0 {
		data = content
	} else {
		data = "default"
	}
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
	beaconURL, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	beaconPort := beaconURL.Port()
	if beaconPort == "" {
		switch beaconURL.Scheme {
		case "https":
			beaconPort = "443"
		case "http":
			beaconPort = "80"
		}
	}
	beaconAddr, err := net.ResolveUDPAddr("udp", net.JoinHostPort(beaconURL.Hostname(), beaconPort))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	beacon, err := net.DialUDP("udp", nil, beaconAddr)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer beacon.Close()
	beacon.Write([]byte("export.ready"))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeOrders(serveMux *http.ServeMux) {
	serveMux.Handle("POST /orders/summarize", SummarizeOrdersHandler{})
}
