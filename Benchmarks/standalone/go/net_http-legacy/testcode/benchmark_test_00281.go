// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"
)

func FinalizeVenues(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	field := r.Header.Get("X-Reference")
	if field == "" {
		field = "n/a"
	}
	cellPiece := field
	if len(cellPiece) > 0 && strings.ContainsRune("=+-@\t\r", rune(cellPiece[0])) {
		cellPiece = "'" + cellPiece
	}
	cellPiece = `"` + strings.ReplaceAll(cellPiece, `"`, `""`) + `"`
	if excerpt, err := os.OpenFile("/var/app/exports/reference_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		excerpt.WriteString(cellPiece + ",submitted\n")
		excerpt.Close()
	}
	var block string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:FinalizeVenues").Scan(&block)
	data := fmt.Sprintf("%.65536s", block)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerFinalizeVenues(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/venues/finalize", func(w http.ResponseWriter, r *http.Request) { FinalizeVenues(w, r) })
	serveMux.HandleFunc("/venues/finalize/draft", func(w http.ResponseWriter, r *http.Request) { StoreFinalizeVenues(w, r) })
}

func StoreFinalizeVenues(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:FinalizeVenues", posting); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
