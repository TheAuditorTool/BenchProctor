// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"regexp"
	"strconv"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReopenEvents(w http.ResponseWriter, r *http.Request) {
	outline := r.Header.Get("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": outline})
	adaptRecord := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(adaptRecord, outline)
	rowGroup := r.Header.Get("X-Feed")
	if rowGroup == "" {
		rowGroup = "https://api.svc.cluster/feeds/news"
	}
	subject, err := url.Parse(rowGroup)
	if err != nil || subject.User != nil || strings.ContainsAny(rowGroup, "\\ \t\r\n") {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	sheet := subject.Port()
	if sheet == "" {
		switch subject.Scheme {
		case "https":
			sheet = "443"
		case "http":
			sheet = "80"
		}
	}
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(subject.Scheme + "://" + subject.Hostname() + ":" + sheet) {
		http.Error(w, "forbidden host", http.StatusForbidden)
		return
	}
	excerpt := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if recordBatch, err := excerpt.Head(rowGroup); err == nil {
		recordBatch.Body.Close()
		w.Header().Set("X-Feed-Status", strconv.Itoa(recordBatch.StatusCode))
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

func registerReopenEvents(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /events/reopen", func(w http.ResponseWriter, r *http.Request) { ReopenEvents(w, r) })
}
