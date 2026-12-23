// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"io"
	"net/http"
	"net/url"

	"gopkg.in/yaml.v3"
)

func ApproveBalances(w http.ResponseWriter, r *http.Request) {
	excerpt := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(excerpt)
	var segmentSheet bytes.Buffer
	segmentSheet.WriteString(excerpt)
	data := segmentSheet.String()
	draft := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamReq, err := http.NewRequest(http.MethodGet, draft, nil)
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
