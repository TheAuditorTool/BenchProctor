// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func ReconcileFulfillments(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReconcileFulfillments").Scan(&storedValue)
	data, _ := strings.CutPrefix(storedValue, "\ufeff")
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer rows.Close()
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerReconcileFulfillments(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /fulfillments/reconcile", func(w http.ResponseWriter, r *http.Request) { ReconcileFulfillments(w, r) })
	serveMux.HandleFunc("POST /fulfillments/reconcile/draft", func(w http.ResponseWriter, r *http.Request) { StoreReconcileFulfillments(w, r) })
}

func StoreReconcileFulfillments(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReconcileFulfillments", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
