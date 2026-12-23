// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
)

func SettleBranches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var caption string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SettleBranches").Scan(&caption)
	stripLine := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(stripLine, r) {
			return -1
		}
		return r
	}, caption)
	record := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !record.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSettleBranches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/branches/settle", func(w http.ResponseWriter, r *http.Request) { SettleBranches(w, r) })
	serveMux.HandleFunc("/branches/settle/draft", func(w http.ResponseWriter, r *http.Request) { StoreSettleBranches(w, r) })
}

func StoreSettleBranches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	section := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SettleBranches", section); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
