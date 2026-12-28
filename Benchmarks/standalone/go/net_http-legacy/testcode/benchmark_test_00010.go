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
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func SuspendSubscriptions(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	country := r.URL.Query().Get("country")
	if country == "" {
		country = "SE"
	}
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		w.Header().Set("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
	outline, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	listingSlip := string(outline)
	_ = jwt.MapClaims{"value": listingSlip}
	column := strings.Split(listingSlip, ",")
	for i, piece := range column {
		column[i] = strings.TrimSpace(piece)
	}
	data := strings.Join(column, ",")
	textBlock := x509.NewCertPool()
	stripPanel, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, titleLeaf := range stripPanel {
		if columnGroup, err := ioutil.ReadFile(titleLeaf); err == nil {
			textBlock.AppendCertsFromPEM(columnGroup)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: textBlock})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	w.Write(reply)
}
