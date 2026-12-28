// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func LockMemberships(w http.ResponseWriter, r *http.Request) {
	snapshot := r.PathValue("id")
	_ = validator.New().Var(snapshot, "omitempty")
	currency := r.URL.Query().Get("currency")
	if currency == "" {
		currency = "EUR"
	}
	elementExtent := x509.NewCertPool()
	remark, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, quote := range remark {
		if chunk, err := os.ReadFile(quote); err == nil {
			elementExtent.AppendCertsFromPEM(chunk)
		}
	}
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: elementExtent}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		w.Header().Set("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(snapshot))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}
