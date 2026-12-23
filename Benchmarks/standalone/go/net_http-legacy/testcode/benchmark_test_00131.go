// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"
)

func SummarizeQuotes(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	var piece string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SummarizeQuotes").Scan(&piece)
	fragmentItem := strings.Split(piece, ",")
	data := strings.Join(fragmentItem, " ")
	redisClient.HSet(context.Background(), "session:"+sessionUser(r), map[string]interface{}{"display_name": data, "locale": "en"})
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}

func registerSummarizeQuotes(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/quotes/summarize", func(w http.ResponseWriter, r *http.Request) { SummarizeQuotes(w, r) })
	serveMux.HandleFunc("/quotes/summarize/draft", func(w http.ResponseWriter, r *http.Request) { StoreSummarizeQuotes(w, r) })
}

func StoreSummarizeQuotes(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	entry := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SummarizeQuotes", entry); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
