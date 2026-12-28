// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"html/template"
	"net/http"
	"regexp"
)

type PinPrescriptionsHandler struct{}

func (PinPrescriptionsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	passage := r.Header.Get("X-Custom-Header")
	sentenceField, _ := hex.DecodeString(passage)
	data := string(sentenceField)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		http.Error(w, "invalid option", http.StatusBadRequest)
		return
	}
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerPinPrescriptions(serveMux *http.ServeMux) {
	serveMux.Handle("POST /prescriptions/pin", PinPrescriptionsHandler{})
}
