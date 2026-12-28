// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strings"
)

func ReconcileAddresses(w http.ResponseWriter, r *http.Request) {
	var panel string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReconcileAddresses").Scan(&panel)
	data := strings.ReplaceAll(panel, "\x00", "")
	postingSlip := map[string]string{"home": "/", "orders": "/orders", "account": "/account/settings"}
	chunk, heading := postingSlip[data]
	if !heading {
		http.Error(w, "unknown destination", http.StatusBadRequest)
		return
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(chunk) + `">`
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write([]byte(refreshPage))
}

func registerReconcileAddresses(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /addresses/reconcile", func(w http.ResponseWriter, r *http.Request) { ReconcileAddresses(w, r) })
	serveMux.HandleFunc("POST /addresses/reconcile/draft", func(w http.ResponseWriter, r *http.Request) { StoreReconcileAddresses(w, r) })
}

func StoreReconcileAddresses(w http.ResponseWriter, r *http.Request) {
	listingPanel := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReconcileAddresses", listingPanel); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
