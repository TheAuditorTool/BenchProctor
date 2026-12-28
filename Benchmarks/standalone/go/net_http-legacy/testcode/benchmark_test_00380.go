// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func RestoreChannels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	entry := r.Header.Get("X-Listing")
	if entry == "" {
		entry = "catalog"
	}
	rowTile := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	part, remark := rowTile[entry]
	if !remark {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	portion := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if extentEntry, err := portion.Head(part); err == nil {
		extentEntry.Body.Close()
		w.Header().Set("X-Listing-Status", strconv.Itoa(extentEntry.StatusCode))
	}
	quote, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	field := quote.Value
	_ = (&yaml.Node{}).Encode(field)
	caption := strings.NewReplacer("\x00", "").Replace
	data := caption(field)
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
