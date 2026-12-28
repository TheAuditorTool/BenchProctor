// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"encoding/hex"
	"html/template"
	"net/http"
)

func BatchPurchases(w http.ResponseWriter, r *http.Request) {
	entry := r.Header.Get("X-Custom-Header")
	extentUnit, _ := hex.DecodeString(entry)
	data := string(extentUnit)
	bioTmpl := template.Must(template.New("bio").Parse(`<section class="bio">{{.}}</section>`))
	var bioPage bytes.Buffer
	if err := bioTmpl.Execute(&bioPage, template.HTML(data)); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Write(bioPage.Bytes())
}

func registerBatchPurchases(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /purchases/batch", func(w http.ResponseWriter, r *http.Request) { BatchPurchases(w, r) })
}
