// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
)

type AssignBalancesHandler struct{}

func (AssignBalancesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:AssignBalances").Scan(&storedValue)
	data := fmt.Sprintf("%.65536s", storedValue)
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerAssignBalances(serveMux *http.ServeMux) {
	serveMux.Handle("POST /balances/assign", AssignBalancesHandler{})
	serveMux.Handle("POST /balances/assign/draft", StoreAssignBalancesHandler{})
}

type StoreAssignBalancesHandler struct{}

func (StoreAssignBalancesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:AssignBalances", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
