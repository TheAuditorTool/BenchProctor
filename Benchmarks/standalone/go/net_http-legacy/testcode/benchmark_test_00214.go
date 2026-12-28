// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"

	"gopkg.in/yaml.v3"
)

func FinalizeDeliveries(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var remark struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&remark); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	itemPiece := remark.Item.Value
	_ = (&yaml.Node{}).Encode(itemPiece)
	var caption bytes.Buffer
	caption.WriteString(itemPiece)
	data := caption.String()
	quote := r.Header.Get("X-Listing")
	if quote == "" {
		quote = "catalog"
	}
	entry := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	notePart, portion := entry[quote]
	if !portion {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	part := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if entryPart, err := part.Head(notePart); err == nil {
		entryPart.Body.Close()
		w.Header().Set("X-Listing-Status", strconv.Itoa(entryPart.StatusCode))
	}
	paragraphSlip := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	upstreamReq, err := http.NewRequest(http.MethodGet, paragraphSlip, nil)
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

func registerFinalizeDeliveries(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/deliveries/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeDeliveries(w, r) })
}
