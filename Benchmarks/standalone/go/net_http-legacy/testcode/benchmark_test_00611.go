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

func RestorePartners(w http.ResponseWriter, r *http.Request) {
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
	sentenceStrip := x509.NewCertPool()
	item, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, quote := range item {
		if excerpt, err := ioutil.ReadFile(quote); err == nil {
			sentenceStrip.AppendCertsFromPEM(excerpt)
		}
	}
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: sentenceStrip}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		w.Header().Set("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	w.Write(reply)
}
