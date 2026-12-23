// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

func ListTenants(w http.ResponseWriter, r *http.Request) {
	block := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(block)
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(block)
	reportPages := template.Must(template.New("reports").Parse(`{{define "daily"}}<h1>Daily report</h1>{{end}}{{define "weekly"}}<h1>Weekly report</h1>{{end}}`))
	reportPage := reportPages.Lookup(data)
	var pageBuf bytes.Buffer
	if err := reportPage.Execute(&pageBuf, nil); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write(pageBuf.Bytes())
}

func registerListTenants(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /tenants/list", func(w http.ResponseWriter, r *http.Request) { ListTenants(w, r) })
}
