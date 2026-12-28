// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"context"
	"html"
	"net/http"
	"strings"
	texttemplate "text/template"
	"time"
)

func RankEstimates(w http.ResponseWriter, r *http.Request) {
	passage := r.Header.Get("X-Announcement")
	if passage == "" {
		passage = "Welcome"
	}
	tileColumn := html.EscapeString(passage)
	redisClient.Set(context.Background(), "page:announcement", tileColumn, time.Hour)
	var field string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RankEstimates").Scan(&field)
	data := strings.TrimFunc(field, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	processed := html.EscapeString(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func StoreRankEstimates(w http.ResponseWriter, r *http.Request) {
	content := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RankEstimates", content); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
