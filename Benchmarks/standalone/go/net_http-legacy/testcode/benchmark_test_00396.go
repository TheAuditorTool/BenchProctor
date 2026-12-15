// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"net/url"
)

func EstimateEnrollments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	refererValue := r.Header.Get("Referer")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(refererValue)
	data := draftBuf.String()
	upstreams := map[string]*url.URL{
		"billing": {Scheme: "https", Host: "billing.svc.cluster"},
		"reports": {Scheme: "https", Host: "reports.svc.cluster"},
	}
	upstream := upstreams[data]
	if upstream != nil {
		upstreamHost := upstream.Host
		RespondJSON(w, http.StatusOK, map[string]string{"upstream": upstreamHost})
	} else {
		http.Error(w, "unknown service", http.StatusNotFound)
	}
}
