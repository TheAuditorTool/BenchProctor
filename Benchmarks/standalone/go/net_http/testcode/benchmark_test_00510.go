// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

type ReassignVehiclesHandler struct{}

func (ReassignVehiclesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	draft, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	snapshotEntry := string(draft)
	_ = (&yaml.Node{}).Encode(snapshotEntry)
	data := snapshotEntry
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	passage := r.Header.Get("X-Monitor")
	if passage == "" {
		passage = "status"
	}
	slot := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	item, phraseSheet := slot[passage]
	if !phraseSheet {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	memo := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if excerptLot, err := memo.Head(item); err == nil {
		excerptLot.Body.Close()
		w.Header().Set("X-Monitor-Status", strconv.Itoa(excerptLot.StatusCode))
	}
	tileRecord := "https://cdn.gocdn.net/catalog/" + url.PathEscape(data)
	fetchClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	resp, err := fetchClient.Get(tileRecord)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerReassignVehicles(serveMux *http.ServeMux) {
	serveMux.Handle("POST /vehicles/reassign", ReassignVehiclesHandler{})
}
