// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func ApproveDispatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	entry := r.Header.Get("X-Listing")
	if entry == "" {
		entry = "catalog"
	}
	paragraphStack := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	portion, field := paragraphStack[entry]
	if !field {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	part := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if tileUnit, err := part.Head(portion); err == nil {
		tileUnit.Body.Close()
		w.Header().Set("X-Listing-Status", strconv.Itoa(tileUnit.StatusCode))
	}
	caption, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	textRecord := caption.Value
	_ = (&yaml.Node{}).Encode(textRecord)
	summaryStrip := strings.NewReplacer("\x00", "").Replace
	data := summaryStrip(textRecord)
	clauseRecord := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	noteTile, summarySheet := clauseRecord[data]
	if !summarySheet {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	probeClient := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	probe, err := probeClient.Head(noteTile)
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

func registerApproveDispatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/dispatches/approve", func(w http.ResponseWriter, r *http.Request) { ApproveDispatches(w, r) })
}
