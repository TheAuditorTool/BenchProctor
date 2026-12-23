// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html"
	"log"
	"net/http"

	"gopkg.in/yaml.v3"
)

func ReassignLots(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion := r.URL.Query().Get("shortcut")
	if portion == "" {
		portion = "orders"
	}
	fragmentExtent := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	tile, item := fragmentExtent[portion]
	if !item {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request shortcut=%s", tile)
	heading := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(heading)
	data := fmt.Sprintf("%.65536s", heading)
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerReassignLots(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/lots/reassign", func(w http.ResponseWriter, r *http.Request) { ReassignLots(w, r) })
}
