// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"

	"github.com/go-playground/validator/v10"
)

func ListWarranties(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sample := r.Header.Values("X-Tag")
	var summaryStrip string
	if len(sample) > 0 {
		summaryStrip = sample[0]
	}
	_ = validator.New().Var(summaryStrip, "omitempty")
	var data string
	if len(summaryStrip) > 0 {
		data = summaryStrip
	} else {
		data = "default"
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

func registerListWarranties(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/warranties/list", func(w http.ResponseWriter, r *http.Request) { ListWarranties(w, r) })
}
