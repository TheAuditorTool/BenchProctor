// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func NotifyPickups(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.Header.Get("Referer")
	_ = (&yaml.Node{}).Encode(summary)
	noteStack := strings.Split(summary, ",")
	data := strings.Join(noteStack, " ")
	clause := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	tile, item := clause[data]
	if !item {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(tile) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}
