// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"
	"regexp"

	"gopkg.in/yaml.v3"
)

func SettleReceipts(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	sentence := r.FormValue("multipart_field")
	_ = (&yaml.Node{}).Encode(sentence)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(sentence)[1]
	reportPages := template.Must(template.New("reports").Parse(`{{define "daily"}}<h1>Daily report</h1>{{end}}{{define "weekly"}}<h1>Weekly report</h1>{{end}}`))
	reportPage := reportPages.Lookup(data)
	if reportPage == nil {
		reportPage = reportPages.Lookup("daily")
	}
	var pageBuf bytes.Buffer
	if err := reportPage.Execute(&pageBuf, nil); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write(pageBuf.Bytes())
}

func registerSettleReceipts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/receipts/settle", func(w http.ResponseWriter, r *http.Request) { SettleReceipts(w, r) })
}
