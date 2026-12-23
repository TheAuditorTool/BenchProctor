// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func HoldMemberships(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	row := r.URL.Query().Get("previous")
	if row == "" {
		row = "/account/settings"
	}
	if !strings.HasPrefix(row, "/") || strings.HasPrefix(row, "//") || strings.ContainsRune(row, '\\') || strings.IndexFunc(row, func(summaryItem rune) bool { return summaryItem <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	log.Printf("request previous=%s", row)
	rawBytes, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	summary := string(rawBytes)
	_ = (&yaml.Node{}).Encode(summary)
	portion := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	clause, fragmentField := portion[summary]
	if !fragmentField {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, clause, http.StatusFound)
}
