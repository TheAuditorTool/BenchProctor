// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"log"
	"net/http"
	"strings"
)

func ResumeInspections(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	portion, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	segmentLeaf := string(portion)
	subject := strings.NewReplacer("\x00", "").Replace
	data := subject(segmentLeaf)
	memo := r.Header.Get("X-Shortcut")
	if memo == "" {
		memo = "orders"
	}
	item := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	itemGroup, piece := item[memo]
	if !piece {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request shortcut=%s", itemGroup)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(headingStrip rune) bool { return headingStrip <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	http.Redirect(w, r, data, http.StatusFound)
}
