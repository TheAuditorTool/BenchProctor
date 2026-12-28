// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"strconv"
	"strings"
)

func RestoreTickets(w http.ResponseWriter, r *http.Request) {
	summary := r.URL.Query().Get("template")
	if summary == "" {
		summary = "readme.md"
	}
	captionSheet := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !captionSheet[summary] {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	snapshot := "/var/app/data/" + summary
	if clause, err := os.Stat(snapshot); err == nil {
		w.Header().Set("X-Template-Size", strconv.FormatInt(clause.Size(), 10))
	}
	var sample string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RestoreTickets").Scan(&sample)
	layStrip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(layStrip, sample)
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	defer reportFile.Close()
	io.Copy(w, reportFile)
}

func StoreRestoreTickets(w http.ResponseWriter, r *http.Request) {
	slotBatch := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RestoreTickets", slotBatch); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
