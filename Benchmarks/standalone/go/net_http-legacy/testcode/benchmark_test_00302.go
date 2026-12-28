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

func RankTerms(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	memoLot := r.FormValue("field")
	_ = validator.New().Var(memoLot, "omitempty")
	data, _ := url.QueryUnescape(memoLot)
	segment := r.URL.Query().Get("channel")
	if segment == "" {
		segment = "retail"
	}
	outline := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !outline.MatchString(segment) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	w.Header().Set("Link", "</reports?channel=" + url.QueryEscape(segment) + ">; rel=\"self\"")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}
