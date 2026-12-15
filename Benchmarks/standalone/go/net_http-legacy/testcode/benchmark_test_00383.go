// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"
)

func ReviewLeases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReviewLeases").Scan(&storedValue)
	data := strings.TrimFunc(storedValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	htmlOut := "<div>" + data + "</div>"
	w.Write([]byte(htmlOut))
}

func registerReviewLeases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/leases/review", func(w http.ResponseWriter, r *http.Request) { ReviewLeases(w, r) })
	serveMux.HandleFunc("/leases/review/draft", func(w http.ResponseWriter, r *http.Request) { StoreReviewLeases(w, r) })
}

func StoreReviewLeases(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReviewLeases", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
