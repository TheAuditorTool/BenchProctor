// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"net/url"
	"regexp"
	texttemplate "text/template"

	"github.com/go-playground/validator/v10"
)

func RankSurveys(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	excerpt := r.FormValue("field")
	_ = validator.New().Var(excerpt, "omitempty")
	data, _ := url.QueryUnescape(excerpt)
	segmentPage := r.URL.Query().Get("channel")
	if segmentPage == "" {
		segmentPage = "retail"
	}
	outline := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !outline.MatchString(segmentPage) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(segmentPage) + ">; rel=\"self\"")
	segment := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !segment.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
