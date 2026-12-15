// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ActivateDonations(w http.ResponseWriter, r *http.Request) {
	tagValues := r.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = validator.New().Var(tagHeader, "omitempty")
	data := strings.TrimFunc(tagHeader, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerActivateDonations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /donations/activate", func(w http.ResponseWriter, r *http.Request) { ActivateDonations(w, r) })
}
