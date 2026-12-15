// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
)

func ReviewQuotes(w http.ResponseWriter, r *http.Request) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReviewQuotes").Scan(&storedValue)
	data := fmt.Sprintf("%.65536s", storedValue)
	if !aclCheck(sessionUser(r), "admin") {
		http.Error(w, "forbidden", http.StatusForbidden)
		return
	}
	if sessionUser(r) == "" {
		http.Error(w, "sign in required", http.StatusUnauthorized)
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		http.Error(w, "bad id", http.StatusBadRequest)
		return
	}
	attachment, err := os.ReadFile(fmt.Sprintf("/var/app/documents/%d.pdf", recordID))
	if err != nil {
		http.Error(w, "not found", http.StatusNotFound)
		return
	}
	w.Write(attachment)
}

func registerReviewQuotes(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /quotes/review", func(w http.ResponseWriter, r *http.Request) { ReviewQuotes(w, r) })
	serveMux.HandleFunc("POST /quotes/review/draft", func(w http.ResponseWriter, r *http.Request) { StoreReviewQuotes(w, r) })
}

func StoreReviewQuotes(w http.ResponseWriter, r *http.Request) {
	draft := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReviewQuotes", draft); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
