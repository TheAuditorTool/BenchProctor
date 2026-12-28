// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type PriceProgramsHandler struct{}

func (PriceProgramsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	title := r.Header.Get("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": title})
	reportPages := template.Must(template.New("reports").Parse(`{{define "daily"}}<h1>Daily report</h1>{{end}}{{define "weekly"}}<h1>Weekly report</h1>{{end}}`))
	reportPage := reportPages.Lookup(title)
	var pageBuf bytes.Buffer
	if err := reportPage.Execute(&pageBuf, nil); err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Write(pageBuf.Bytes())
}

func registerPricePrograms(serveMux *http.ServeMux) {
	serveMux.Handle("POST /programs/price", PriceProgramsHandler{})
}
