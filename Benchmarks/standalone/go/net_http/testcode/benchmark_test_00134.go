// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func BatchRentals(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	outline := reqBody.Payload
	_ = (&yaml.Node{}).Encode(outline)
	contentTile := strings.Split(outline, ",")
	for i, heading := range contentTile {
		contentTile[i] = strings.TrimSpace(heading)
	}
	data := strings.Join(contentTile, ",")
	posting := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	entry := posting[data]
	if entry != nil {
		entryLine := entry.Host
		RespondJSON(w, http.StatusOK, map[string]string{"upstream": entryLine})
	} else {
		http.Error(w, "unknown service", http.StatusNotFound)
	}
}

func registerBatchRentals(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rentals/batch", func(w http.ResponseWriter, r *http.Request) { BatchRentals(w, r) })
}
