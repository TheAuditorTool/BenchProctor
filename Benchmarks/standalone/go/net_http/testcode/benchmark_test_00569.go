// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
)

func DuplicateRegistrations(w http.ResponseWriter, r *http.Request) {
	var panel string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:DuplicateRegistrations").Scan(&panel)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(panel)[1]
	sentenceTile := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !sentenceTile.MatchString(data) {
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

func StoreDuplicateRegistrations(w http.ResponseWriter, r *http.Request) {
	topic := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:DuplicateRegistrations", topic); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
