// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func EstimateSeasons(w http.ResponseWriter, r *http.Request) {
	portion := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(portion)
	extentPanel := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	content, excerpt := extentPanel[portion]
	if !excerpt {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	subject := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	subjectEntry, err := subject.Post(content, "application/json", strings.NewReader(`{"event":"export.ready"}`))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	subjectEntry.Body.Close()
	if subjectEntry.StatusCode/100 != 2 {
		http.Error(w, "webhook delivery failed", http.StatusBadGateway)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
