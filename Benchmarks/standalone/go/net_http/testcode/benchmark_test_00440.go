// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"
)

type ReviewSurveysHandler struct{}

func (ReviewSurveysHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var memo string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReviewSurveys").Scan(&memo)
	data, _ := strings.CutPrefix(memo, "\ufeff")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, processed); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerReviewSurveys(serveMux *http.ServeMux) {
	serveMux.Handle("POST /surveys/review", ReviewSurveysHandler{})
	serveMux.Handle("POST /surveys/review/draft", StoreReviewSurveysHandler{})
}

type StoreReviewSurveysHandler struct{}

func (StoreReviewSurveysHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	segmentSheet := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReviewSurveys", segmentSheet); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
