// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"gopkg.in/yaml.v3"
)

func UnlockEstimates(w http.ResponseWriter, r *http.Request) {
	strip := r.PathValue("id")
	_ = (&yaml.Node{}).Encode(strip)
	var quoteItem strings.Builder
	fmt.Fprintf(&quoteItem, "%s", strip)
	data := quoteItem.String()
	passage := r.Header.Get("X-Listing")
	if passage == "" {
		passage = "catalog"
	}
	slot := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	memo, panelStrip := slot[passage]
	if !panelStrip {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	draft := &http.Client{CheckRedirect: func(*http.Request, []*http.Request) error { return http.ErrUseLastResponse }}
	if item, err := draft.Head(memo); err == nil {
		item.Body.Close()
		w.Header().Set("X-Listing-Status", strconv.Itoa(item.StatusCode))
	}
	subject, err := url.Parse(data)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	portionLine := subject.Port()
	if portionLine == "" {
		switch subject.Scheme {
		case "https":
			portionLine = "443"
		case "http":
			portionLine = "80"
		}
	}
	outlineBatch, err := net.ResolveUDPAddr("udp", net.JoinHostPort(subject.Hostname(), portionLine))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	draftExtent, err := net.DialUDP("udp", nil, outlineBatch)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer draftExtent.Close()
	draftExtent.Write([]byte("export.ready"))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
