// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"html/template"
	"net/http"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type SplitVouchersHandler struct{}

func (SplitVouchersHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	heading := r.Header.Get("X-Forwarded-For")
	_, _ = bson.Marshal(bson.M{"value": heading})
	reportPages := template.Must(template.New("reports").Parse(`{{define "daily"}}<h1>Daily report</h1>{{end}}{{define "weekly"}}<h1>Weekly report</h1>{{end}}`))
	reportPage := reportPages.Lookup(heading)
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

func registerSplitVouchers(serveMux *http.ServeMux) {
	serveMux.Handle("POST /vouchers/split", SplitVouchersHandler{})
}
