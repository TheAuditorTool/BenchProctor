// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/json"
	"html/template"
	"net/http"

	"gopkg.in/yaml.v3"
)

func ExtendPickups(w http.ResponseWriter, r *http.Request) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	nestedValue := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(nestedValue)
	var data string
	if len(nestedValue) > 0 {
		data = nestedValue
	} else {
		data = "default"
	}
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

func registerExtendPickups(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /pickups/extend", func(w http.ResponseWriter, r *http.Request) { ExtendPickups(w, r) })
}
