// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"

	"gopkg.in/yaml.v3"
)

type ResumeTeamsHandler struct{}

func (ResumeTeamsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	slotLine := r.URL.Query().Get("id")
	_ = (&yaml.Node{}).Encode(slotLine)
	data := strings.Join(strings.FieldsFunc(slotLine, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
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

func registerResumeTeams(serveMux *http.ServeMux) {
	serveMux.Handle("/teams/resume", ResumeTeamsHandler{})
}
