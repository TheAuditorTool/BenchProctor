// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func CreateBudgets(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	draftBatch := r.Header.Get("Accept")
	_ = validator.New().Var(draftBatch, "omitempty")
	var entry []string
	for _, field := range strings.Split(draftBatch, ",") {
		if field != "" {
			entry = append(entry, field)
		}
	}
	data := strings.Join(entry, ",")
	caption := r.Header.Get("X-Avatar")
	if caption == "" {
		caption = "default.png"
	}
	part := "https://cdn.gocdn.net/catalog/" + url.PathEscape(caption)
	cardColumn := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if quote, err := cardColumn.Head(part); err == nil {
		quote.Body.Close()
		w.Header().Set("X-Avatar-Status", strconv.Itoa(quote.StatusCode))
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
