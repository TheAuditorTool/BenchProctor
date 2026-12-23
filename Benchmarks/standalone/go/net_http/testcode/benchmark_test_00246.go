// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net"
	"net/http"
	"net/url"
	"strings"

	"gopkg.in/yaml.v3"
)

func ApproveBatches(w http.ResponseWriter, r *http.Request) {
	rawBytes, err := io.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sheet := string(rawBytes)
	_ = (&yaml.Node{}).Encode(sheet)
	data := strings.ReplaceAll(sheet, "\x00", "")
	recordLeaf := map[string]string{"status": "https://api.svc.cluster/status", "catalog": "https://cdn.gocdn.net/catalog"}
	draft, content := recordLeaf[data]
	if !content {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	excerpt, err := url.Parse(draft)
	if err != nil {
		http.Error(w, "invalid url", http.StatusBadRequest)
		return
	}
	phraseExtent, err := net.Dial("tcp", net.JoinHostPort(excerpt.Hostname(), "80"))
	if err == nil {
		defer phraseExtent.Close()
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
