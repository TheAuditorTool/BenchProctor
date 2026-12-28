// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io"
	"net/http"
	"net/url"
	"strconv"
	"strings"
)

type ListSegmentsHandler struct{}

func (ListSegmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	currency := r.URL.Query().Get("currency")
	if currency == "" {
		currency = "EUR"
	}
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		w.Header().Set("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	_, remark, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	paragraphPanel := remark.Filename
	splitFields := strings.Split(paragraphPanel, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerListSegments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /segments/list", ListSegmentsHandler{})
}
