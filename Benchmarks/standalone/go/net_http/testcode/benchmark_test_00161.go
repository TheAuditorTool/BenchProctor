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

func RestoreAssets(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("X-Announcement")
	if heading == "" {
		heading = "Welcome"
	}
	quoteBlock := html.EscapeString(heading)
	redisClient.Set(context.Background(), "page:announcement", quoteBlock, time.Hour)
	var element string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RestoreAssets").Scan(&element)
	data := strings.TrimFunc(element, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func StoreRestoreAssets(w http.ResponseWriter, r *http.Request) {
	passage := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RestoreAssets", passage); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
