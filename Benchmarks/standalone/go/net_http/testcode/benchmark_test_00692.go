// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"regexp"

	"gopkg.in/yaml.v3"
)

func TrackPrescriptions(w http.ResponseWriter, r *http.Request) {
	slot, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	fragmentTile := slot.Value
	_ = (&yaml.Node{}).Encode(fragmentTile)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(fragmentTile)[1]
	strip := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	passage, subject := strip[data]
	if !subject {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	segmentBlock, err := url.Parse(passage)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	item := segmentBlock.Port()
	if item == "" {
		switch segmentBlock.Scheme {
		case "https":
			item = "443"
		case "http":
			item = "80"
		}
	}
	detailStrip, err := net.ResolveUDPAddr("udp", net.JoinHostPort(segmentBlock.Hostname(), item))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	noteCard, err := net.DialUDP("udp", nil, detailStrip)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer noteCard.Close()
	noteCard.Write([]byte("export.ready"))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
