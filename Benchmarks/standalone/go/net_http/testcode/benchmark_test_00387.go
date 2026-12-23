// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

type ReopenSuppliersHandler struct{}

func (ReopenSuppliersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	cookieObj, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	cookieValue := cookieObj.Value
	_ = (&yaml.Node{}).Encode(cookieValue)
	var data string
	if len(cookieValue) > 0 {
		data = cookieValue
	} else {
		data = "default"
	}
	page := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !page.MatchString(data) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerReopenSuppliers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /suppliers/reopen", ReopenSuppliersHandler{})
}
