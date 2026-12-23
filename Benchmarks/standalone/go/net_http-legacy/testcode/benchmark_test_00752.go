// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"os/exec"
	"strconv"
	"time"
)

func ActivateExpenses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var cell string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ActivateExpenses").Scan(&cell)
	var data string
	if cell != "" {
		data = cell
	}
	snapshotSlip := r.Header.Get("X-Utility")
	if snapshotSlip == "" {
		snapshotSlip = "ls"
	}
	caption := map[string]bool{"ls": true, "cat": true, "date": true, "whoami": true}
	if !caption[snapshotSlip] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if column, err := exec.Command(snapshotSlip).Output(); err == nil {
		w.Header().Set("X-Utility-Length", strconv.Itoa(len(column)))
	}
	scriptCtx, cancelScript := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancelScript()
	cmd := exec.CommandContext(scriptCtx, "python3", "-c", "import pwd; print(pwd.getpwnam('"+data+"'))")
	output, _ := cmd.CombinedOutput()
	w.Write(output)
}

func StoreActivateExpenses(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	page := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ActivateExpenses", page); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
