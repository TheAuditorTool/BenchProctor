// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/microcosm-cc/bluemonday"
)

func PriceBatches(w http.ResponseWriter, r *http.Request) {
	var page string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PriceBatches").Scan(&page)
	data, _ := strings.CutPrefix(page, "\ufeff")
	processed := bluemonday.UGCPolicy().Sanitize(data)
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerPriceBatches(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /batches/price", func(w http.ResponseWriter, r *http.Request) { PriceBatches(w, r) })
	serveMux.HandleFunc("POST /batches/price/draft", func(w http.ResponseWriter, r *http.Request) { StorePriceBatches(w, r) })
}

func StorePriceBatches(w http.ResponseWriter, r *http.Request) {
	portionRow := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PriceBatches", portionRow); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
