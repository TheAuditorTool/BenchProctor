// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func EstimateLocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	item := r.Header.Get("X-Previous")
	if item == "" {
		item = "/account/settings"
	}
	if !strings.HasPrefix(item, "/") || strings.HasPrefix(item, "//") || strings.ContainsRune(item, '\\') || strings.IndexFunc(item, func(snapshotSlip rune) bool { return snapshotSlip <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("X-Previous", item)
	segmentPage := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(segmentPage)
	var data string
	if segmentPage != "" {
		data = segmentPage
	}
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(partTile rune) bool { return partTile <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
