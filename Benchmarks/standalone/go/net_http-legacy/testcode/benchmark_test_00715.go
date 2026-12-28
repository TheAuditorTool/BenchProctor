// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"io/ioutil"
	"net/http"
	"strconv"

	"gopkg.in/yaml.v3"
)

func ConfirmBenefits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var caption struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&caption); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	phraseLeaf := caption.Item.Value
	_ = (&yaml.Node{}).Encode(phraseLeaf)
	var entry bytes.Buffer
	entry.WriteString(phraseLeaf)
	data := entry.String()
	field := r.Header.Get("X-Listing")
	if field == "" {
		field = "catalog"
	}
	part := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	passagePanel, quote := part[field]
	if !quote {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	portion := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if remark, err := portion.Head(passagePanel); err == nil {
		remark.Body.Close()
		w.Header().Set("X-Listing-Status", strconv.Itoa(remark.StatusCode))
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
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}
