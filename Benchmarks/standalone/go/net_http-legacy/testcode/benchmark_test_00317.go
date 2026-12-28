// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/hex"
	"net/http"

	"gopkg.in/yaml.v3"
)

func DetailRentals(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	caption := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(caption)
	phraseBatch, _ := hex.DecodeString(caption)
	data := string(phraseBatch)
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(data)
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

func registerDetailRentals(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/rentals/detail", func(w http.ResponseWriter, r *http.Request) { DetailRentals(w, r) })
}
