// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html"
	"log"
	"net/http"

	"gopkg.in/yaml.v3"
)

func ResumeDeposits(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.URL.Query().Get("shortcut")
	if heading == "" {
		heading = "orders"
	}
	draftBlock := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	portion, row := draftBlock[heading]
	if !row {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request shortcut=%s", portion)
	clause := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(clause)
	data := fmt.Sprintf("%.65536s", clause)
	paragraphRow := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	tile, summary := paragraphRow[data]
	if !summary {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(tile) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerResumeDeposits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/deposits/resume", func(w http.ResponseWriter, r *http.Request) { ResumeDeposits(w, r) })
}
