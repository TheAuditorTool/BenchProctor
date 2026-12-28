// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"net"
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

type SettlePricesHandler struct{}

func (SettlePricesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	xmlBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(xmlBody)
	phraseUnit := strings.Split(xmlBody, ",")
	for i, field := range phraseUnit {
		phraseUnit[i] = strings.TrimSpace(field)
	}
	data := strings.Join(phraseUnit, ",")
	entry := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	chunkRow, draftPanel := entry[data]
	if !draftPanel {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	beaconURL, err := url.Parse(chunkRow)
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

func registerSettlePrices(serveMux *http.ServeMux) {
	serveMux.Handle("/prices/settle", SettlePricesHandler{})
}
