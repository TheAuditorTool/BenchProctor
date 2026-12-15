// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"html/template"
	"net/http"

	"gopkg.in/yaml.v3"
)

func EstimateGuests(w http.ResponseWriter, r *http.Request) {
	authHeader := r.Header.Get("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	hexBytes, _ := hex.DecodeString(authHeader)
	data := string(hexBytes)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerEstimateGuests(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /guests/estimate", func(w http.ResponseWriter, r *http.Request) { EstimateGuests(w, r) })
}
