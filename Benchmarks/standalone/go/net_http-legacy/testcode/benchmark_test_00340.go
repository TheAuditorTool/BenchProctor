// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func ExtendStores(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	panel := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(panel)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(panel)[1]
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

func registerExtendStores(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/stores/extend", func(w http.ResponseWriter, r *http.Request) { ExtendStores(w, r) })
}
