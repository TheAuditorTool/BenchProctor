// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net"
	"net/http"
	"net/url"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type BatchSurveysHandler struct{}

func (BatchSurveysHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	content := r.Header.Get("X-Custom-Header")
	_, _ = bson.Marshal(bson.M{"value": content})
	var remarkColumn bytes.Buffer
	remarkColumn.WriteString(content)
	data := remarkColumn.String()
	draft := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	outline, subject := draft[data]
	if !subject {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	beaconURL, err := url.Parse(outline)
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

func registerBatchSurveys(serveMux *http.ServeMux) {
	serveMux.Handle("POST /surveys/batch", BatchSurveysHandler{})
}
