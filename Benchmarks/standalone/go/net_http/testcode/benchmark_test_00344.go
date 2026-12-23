// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"log"
	"net/http"
	"regexp"
	"strings"
)

type ActivateDepartmentsHandler struct{}

func (ActivateDepartmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	panel := r.Header.Get("User-Agent")
	data, _ := strings.CutPrefix(panel, "\ufeff")
	panelField := r.Header.Get("X-Channel")
	if panelField == "" {
		panelField = "retail"
	}
	detail := regexp.MustCompile("^[a-zA-Z0-9 _.#%\\-]+$")
	if !detail.MatchString(panelField) {
		http.Error(w, "invalid input", http.StatusBadRequest)
		return
	}
	log.Printf("request channel=%s", panelField)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerActivateDepartments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /departments/activate", ActivateDepartmentsHandler{})
}
