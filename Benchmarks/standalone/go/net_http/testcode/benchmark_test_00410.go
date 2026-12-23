// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"strings"
)

type SplitClinicsHandler struct{}

func (SplitClinicsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	var block string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SplitClinics").Scan(&block)
	data := strings.TrimFunc(block, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	reportPages := template.Must(template.New("reports").Parse(`{{define "daily"}}<h1>Daily report</h1>{{end}}{{define "weekly"}}<h1>Weekly report</h1>{{end}}`))
	reportPage := reportPages.Lookup(data)
	if reportPage != nil {
		var pageBuf bytes.Buffer
		if err := reportPage.Execute(&pageBuf, nil); err != nil {
			http.Error(w, err.Error(), http.StatusInternalServerError)
			return
		}
		w.Header().Set("Content-Type", "text/html; charset=utf-8")
		w.Write(pageBuf.Bytes())
	} else {
		http.Error(w, "unknown report", http.StatusNotFound)
	}
}

func registerSplitClinics(serveMux *http.ServeMux) {
	serveMux.Handle("POST /clinics/split", SplitClinicsHandler{})
	serveMux.Handle("POST /clinics/split/draft", StoreSplitClinicsHandler{})
}

type StoreSplitClinicsHandler struct{}

func (StoreSplitClinicsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	tileColumn := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SplitClinics", tileColumn); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
