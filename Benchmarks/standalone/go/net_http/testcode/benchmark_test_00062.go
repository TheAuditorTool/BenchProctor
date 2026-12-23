// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strings"
)

func ShowDonations(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	var sentence strings.Builder
	fmt.Fprintf(&sentence, "%s", userID)
	data := sentence.String()
	recordPanel := r.URL.Query().Get("landing")
	if recordPanel == "" {
		recordPanel = "home"
	}
	card := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	record, draft := card[recordPanel]
	if !draft {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request landing=%s", record)
	http.RedirectHandler(data, http.StatusFound).ServeHTTP(w, r)
}
