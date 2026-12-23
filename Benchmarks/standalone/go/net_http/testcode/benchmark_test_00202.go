// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
)

func ReassignLoans(w http.ResponseWriter, r *http.Request) {
	var row string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReassignLoans").Scan(&row)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(row)[1]
	entryRow := regexp.MustCompile("^[a-zA-Z0-9 _.%,;:/=\\t\\r\\n\\[\\]\\-]+$")
	if !entryRow.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func StoreReassignLoans(w http.ResponseWriter, r *http.Request) {
	notice := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReassignLoans", notice); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
