// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strconv"
	"strings"
)

func TallyReturns(w http.ResponseWriter, r *http.Request) {
	country := r.URL.Query().Get("country")
	if country == "" {
		country = "SE"
	}
	section := x509.NewCertPool()
	fragmentPart, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, block := range fragmentPart {
		if summary, err := os.ReadFile(block); err == nil {
			section.AppendCertsFromPEM(summary)
		}
	}
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: section}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		w.Header().Set("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
	subject := r.URL.Query().Get("id")
	data := strings.Join(strings.FieldsFunc(subject, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	w.Write(reply)
}
