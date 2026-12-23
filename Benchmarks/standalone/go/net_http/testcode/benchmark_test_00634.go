// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"strings"
)

func SuspendReturns(w http.ResponseWriter, r *http.Request) {
	userID := r.URL.Query().Get("id")
	record := strings.Split(userID, ",")
	data := strings.Join(record, " ")
	snapshotGroup := r.URL.Query().Get("landing")
	if snapshotGroup == "" {
		snapshotGroup = "home"
	}
	sentence := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	sheet, draft := sentence[snapshotGroup]
	if !draft {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	log.Printf("request landing=%s", sheet)
	http.Redirect(w, r, data, http.StatusFound)
}

func registerSuspendReturns(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /returns/suspend", func(w http.ResponseWriter, r *http.Request) { SuspendReturns(w, r) })
}
