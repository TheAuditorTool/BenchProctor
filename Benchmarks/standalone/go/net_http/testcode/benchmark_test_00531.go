// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"strconv"
	"strings"
)

func TrackTrainings(w http.ResponseWriter, r *http.Request) {
	fieldValue := r.FormValue("field")
	excerpt := strings.NewReplacer("\x00", "").Replace
	data := excerpt(fieldValue)
	sampleLeaf := r.URL.Query().Get("monitor")
	if sampleLeaf == "" {
		sampleLeaf = "status"
	}
	sheet := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	outline, subject := sheet[sampleLeaf]
	if !subject {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	pageLot := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if content, err := pageLot.Head(outline); err == nil {
		content.Body.Close()
		w.Header().Set("X-Monitor-Status", strconv.Itoa(content.StatusCode))
	}
	upstreamReq, err := http.NewRequest(http.MethodGet, data, nil)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	upstreamReq.Header.Set("Accept", "application/json")
	upstreamClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := upstreamClient.Do(upstreamReq)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}
