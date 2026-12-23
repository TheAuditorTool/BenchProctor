// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func ReassignItineraries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	snapshot := r.Header.Values("X-Tag")
	var fieldTile string
	if len(snapshot) > 0 {
		fieldTile = snapshot[0]
	}
	_ = validator.New().Var(fieldTile, "omitempty")
	var data string
	if len(fieldTile) > 0 {
		data = fieldTile
	} else {
		data = "default"
	}
	field := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	clause, part := field[data]
	if !part {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	beaconURL, err := url.Parse(clause)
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

func registerReassignItineraries(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/itineraries/reassign", func(w http.ResponseWriter, r *http.Request) { ReassignItineraries(w, r) })
}
