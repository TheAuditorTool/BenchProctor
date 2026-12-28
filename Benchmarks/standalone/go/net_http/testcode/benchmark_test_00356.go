// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"regexp"
	"strings"
	"time"
)

func BatchTours(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:BatchTours").Scan(&storedValue)
	data, _ := strings.CutPrefix(storedValue, "\ufeff")
	column := regexp.MustCompile("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$")
	if !column.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "sh", "-c", "groups -- "+data)
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func registerBatchTours(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /tours/batch", func(w http.ResponseWriter, r *http.Request) { BatchTours(w, r) })
	serveMux.HandleFunc("POST /tours/batch/draft", func(w http.ResponseWriter, r *http.Request) { StoreBatchTours(w, r) })
}

func StoreBatchTours(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:BatchTours", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
