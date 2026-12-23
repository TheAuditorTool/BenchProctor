// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/http/httputil"
	"net/url"
	"strconv"
)

func UnlockTeams(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sample := r.Header.Get("X-Monitor")
	if sample == "" {
		sample = "status"
	}
	remarkItem := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	title, clause := remarkItem[sample]
	if !clause {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	part := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if chunkCard, err := part.Head(title); err == nil {
		chunkCard.Body.Close()
		w.Header().Set("X-Monitor-Status", strconv.Itoa(chunkCard.StatusCode))
	}
	snapshot := r.FormValue("field")
	data, _ := url.QueryUnescape(snapshot)
	upstreamBase, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid upstream", http.StatusBadRequest)
		return
	}
	httputil.NewSingleHostReverseProxy(upstreamBase).ServeHTTP(w, r)
}
