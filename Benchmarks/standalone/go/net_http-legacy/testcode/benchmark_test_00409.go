// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"strconv"
	"time"
)

func HoldCustomers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var detail string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:HoldCustomers").Scan(&detail)
	var data string
	if detail != "" {
		data = detail
	}
	topicCard := r.Header.Get("X-Utility")
	if topicCard == "" {
		topicCard = "ls"
	}
	column := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !column[topicCard] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if cell, err := exec.Command(topicCard).Output(); err == nil {
		w.Header().Set("X-Utility-Length", strconv.Itoa(len(cell)))
	}
	notice := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !notice[data] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, data)
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func StoreHoldCustomers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	fragmentBlock := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:HoldCustomers", fragmentBlock); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
