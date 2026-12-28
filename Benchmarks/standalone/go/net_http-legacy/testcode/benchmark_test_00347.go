// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"strings"
)

func ReconcileDepartments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	sampleGroup := string(portion)
	item := strings.NewReplacer("\x00", "").Replace
	data := item(sampleGroup)
	phrase := r.Header.Get("X-Shortcut")
	if phrase == "" {
		phrase = "orders"
	}
	piece := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	sentenceSheet, memo := piece[phrase]
	if !memo {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request shortcut=%s", sentenceSheet)
	http.Redirect(w, r, data, http.StatusFound)
}
