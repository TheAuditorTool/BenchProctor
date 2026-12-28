// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/golang-jwt/jwt/v5"
)

func ExtendReturns(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	outline, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	partColumn := string(outline)
	_ = jwt.MapClaims{"value": partColumn}
	posting := strings.Split(partColumn, ",")
	data := strings.Join(posting, " ")
	block := r.URL.Query().Get("currency")
	if block == "" {
		block = "EUR"
	}
	heading := x509.NewCertPool()
	passagePanel, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, piece := range passagePanel {
		if column, err := ioutil.ReadFile(piece); err == nil {
			heading.AppendCertsFromPEM(column)
		}
	}
	extent := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: heading}}}
	if panelLeaf, err := extent.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(block)); err == nil {
		panelLeaf.Body.Close()
		w.Header().Set("X-Rates-Status", strconv.Itoa(panelLeaf.StatusCode))
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}
