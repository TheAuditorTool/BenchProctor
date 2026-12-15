// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/base64"
	"html/template"
	"net/http"

	"github.com/yuin/goldmark"
	"gopkg.in/yaml.v3"
)

func RestoreSurveys(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	decodedBytes, _ := base64.StdEncoding.DecodeString(authHeader)
	data := string(decodedBytes)
	var mdBuf bytes.Buffer
	if err := goldmark.New().Convert([]byte(data), &mdBuf); err != nil {
		http.Error(w, "render failed", http.StatusInternalServerError)
		return
	}
	processed := mdBuf.String()
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(processed)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerRestoreSurveys(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/surveys/restore", func(w http.ResponseWriter, r *http.Request) { RestoreSurveys(w, r) })
}
