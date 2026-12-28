// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strings"
	texttemplate "text/template"
)

func UpdateAllocations(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	recordLine := r.Header.Get("X-Custom-Header")
	data := strings.Join(strings.FieldsFunc(recordLine, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var greeting bytes.Buffer
	if err := texttemplate.Must(texttemplate.New("greeting").Parse(`<h2>Welcome back, {{.}}</h2>`)).Execute(&greeting, data); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(greeting.Bytes())
}

func registerUpdateAllocations(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/allocations/update", func(w http.ResponseWriter, r *http.Request) { UpdateAllocations(w, r) })
}
