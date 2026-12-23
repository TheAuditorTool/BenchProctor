// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"html/template"
	"net/http"
	"strings"
)

type ActivateQuotesHandler struct{}

func (ActivateQuotesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	panel := r.Header.Get("Referer")
	var outlineBlock strings.Builder
	fmt.Fprintf(&outlineBlock, "%s", panel)
	data := outlineBlock.String()
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerActivateQuotes(serveMux *http.ServeMux) {
	serveMux.Handle("POST /quotes/activate", ActivateQuotesHandler{})
}
