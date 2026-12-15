// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"

	"github.com/go-playground/validator/v10"
)

func ShowKits(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = validator.New().Var(tagHeader, "omitempty")
	data := strings.Join(strings.FieldsFunc(tagHeader, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerShowKits(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /kits/show", func(w http.ResponseWriter, r *http.Request) { ShowKits(w, r) })
}
