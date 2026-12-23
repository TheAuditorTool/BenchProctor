// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"
)

type UnlockPledgesHandler struct{}

func (UnlockPledgesHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	posting := r.Header.Get("Referer")
	data := strings.Join(strings.FieldsFunc(posting, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerUnlockPledges(serveMux *http.ServeMux) {
	serveMux.Handle("/pledges/unlock", UnlockPledgesHandler{})
}
