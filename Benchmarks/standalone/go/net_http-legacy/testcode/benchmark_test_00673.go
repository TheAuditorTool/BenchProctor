// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"
	"regexp"
	"strconv"

	"github.com/go-playground/validator/v10"
)

type ListReceiptsHandler struct{}

func (ListReceiptsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	listing := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(listing, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(listing)[1]
	country := r.URL.Query().Get("country")
	if country == "" {
		country = "SE"
	}
	clauseField := x509.NewCertPool()
	item, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, row := range item {
		if heading, err := ioutil.ReadFile(row); err == nil {
			clauseField.AppendCertsFromPEM(heading)
		}
	}
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: clauseField}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		w.Header().Set("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
	captionItem := x509.NewCertPool()
	field, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, quote := range field {
		if excerpt, err := ioutil.ReadFile(quote); err == nil {
			captionItem.AppendCertsFromPEM(excerpt)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: captionItem})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	w.Write(reply)
}

func registerListReceipts(serveMux *http.ServeMux) {
	serveMux.Handle("/receipts/list", ListReceiptsHandler{})
}
