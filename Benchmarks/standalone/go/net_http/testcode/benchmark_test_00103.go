// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strings"
)

func LockPledges(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	var segment strings.Builder
	fmt.Fprintf(&segment, "%s", userID)
	data := segment.String()
	panelField := r.URL.Query().Get("landing")
	if panelField == "" {
		panelField = "home"
	}
	section := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	record, card := section[panelField]
	if !card {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request landing=%s", record)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(tileColumn rune) bool { return tileColumn <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
