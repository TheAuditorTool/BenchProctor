// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"
)

type TrackCustomersHandler struct{}

func (TrackCustomersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var heading string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:TrackCustomers").Scan(&heading)
	segments := strings.Split(heading, ",")
	data := strings.Join(segments, " ")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerTrackCustomers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /customers/track", TrackCustomersHandler{})
	serveMux.Handle("POST /customers/track/draft", StoreTrackCustomersHandler{})
}

type StoreTrackCustomersHandler struct{}

func (StoreTrackCustomersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	clauseStack := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:TrackCustomers", clauseStack); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
