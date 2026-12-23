// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"

	"github.com/microcosm-cc/bluemonday"
)

type MergeListingsHandler struct{}

func (MergeListingsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	summary := r.Header.Get("Referer")
	data := strings.Join(strings.FieldsFunc(summary, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	processed := bluemonday.UGCPolicy().Sanitize(data)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerMergeListings(serveMux *http.ServeMux) {
	serveMux.Handle("/listings/merge", MergeListingsHandler{})
}
