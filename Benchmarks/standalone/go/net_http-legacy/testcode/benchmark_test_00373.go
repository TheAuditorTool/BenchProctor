// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"
	"net/http/httputil"
	"net/url"
	"regexp"

	"gopkg.in/yaml.v3"
)

func NotifyClaims(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var sample struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&sample); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	segmentBatch := sample.Item.Value
	_ = (&yaml.Node{}).Encode(segmentBatch)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(segmentBatch)[1]
	title := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	snapshot, part := title[data]
	if !part {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	upstreamBase, err := url.Parse(snapshot)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}
