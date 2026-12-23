// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"
)

func BatchTrips(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var caption string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:BatchTrips").Scan(&caption)
	clauseRecord := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(clauseRecord, r) {
			return -1
		}
		return r
	}, caption)
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerBatchTrips(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/trips/batch", func(w http.ResponseWriter, r *http.Request) { BatchTrips(w, r) })
	serveMux.HandleFunc("/trips/batch/draft", func(w http.ResponseWriter, r *http.Request) { StoreBatchTrips(w, r) })
}

func StoreBatchTrips(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	record := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:BatchTrips", record); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
