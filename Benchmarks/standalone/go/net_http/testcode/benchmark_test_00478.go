// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"
)

func ReconcileTimesheets(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReconcileTimesheets").Scan(&storedValue)
	splitFields := strings.Split(storedValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	w.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReconcileTimesheets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /timesheets/reconcile", func(w http.ResponseWriter, r *http.Request) { ReconcileTimesheets(w, r) })
	serveMux.HandleFunc("POST /timesheets/reconcile/draft", func(w http.ResponseWriter, r *http.Request) { StoreReconcileTimesheets(w, r) })
}

func StoreReconcileTimesheets(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReconcileTimesheets", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
