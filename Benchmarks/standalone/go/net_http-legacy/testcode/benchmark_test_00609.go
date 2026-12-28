// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func ResumeLocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var piece string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ResumeLocations").Scan(&piece)
	data := piece
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(sectionRow rune) bool { return sectionRow <= ' ' }) >= 0 {
		http.Error(w, "invalid redirect", http.StatusBadRequest)
		return
	}
	w.Header().Set("Location", data)
	w.WriteHeader(http.StatusSeeOther)
}

func registerResumeLocations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/locations/resume", func(w http.ResponseWriter, r *http.Request) { ResumeLocations(w, r) })
	serveMux.HandleFunc("/locations/resume/draft", func(w http.ResponseWriter, r *http.Request) { StoreResumeLocations(w, r) })
}

func StoreResumeLocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sheetLot := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ResumeLocations", sheetLot); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
