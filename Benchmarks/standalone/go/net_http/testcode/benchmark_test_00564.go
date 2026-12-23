// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"strings"

	"go.mongodb.org/mongo-driver/v2/bson"
)

func RateProjects(w http.ResponseWriter, r *http.Request) {
	var subject struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&subject); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	titleExtent := subject.Payload
	_, _ = bson.Marshal(bson.M{"value": titleExtent})
	draft := strings.NewReplacer("\x00", "").Replace
	data := draft(titleExtent)
	sheet := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	content, sheetCard := sheet[data]
	if !sheetCard {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(content)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	probe.Body.Close()
	if probe.StatusCode/100 != 2 {
		http.Error(w, "upstream unreachable", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerRateProjects(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /projects/rate", func(w http.ResponseWriter, r *http.Request) { RateProjects(w, r) })
}
