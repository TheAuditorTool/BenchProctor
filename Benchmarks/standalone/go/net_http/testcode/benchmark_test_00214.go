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
	"strings"

	"github.com/go-playground/validator/v10"
)

type ShowReceiptsHandler struct{}

func (ShowReceiptsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	sentence := r.Header.Get("Origin")
	_ = validator.New().Var(sentence, "omitempty")
	segmentStrip := strings.NewReplacer("\x00", "").Replace
	data := segmentStrip(sentence)
	currency := r.URL.Query().Get("currency")
	if currency == "" {
		currency = "EUR"
	}
	currencyCaPEM, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	currencyRoots := x509.NewCertPool()
	currencyRoots.AppendCertsFromPEM(currencyCaPEM)
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: currencyRoots}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		w.Header().Set("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	section := x509.NewCertPool()
	snapshot, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, block := range snapshot {
		if stripBlock, err := os.ReadFile(block); err == nil {
			section.AppendCertsFromPEM(stripBlock)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: section}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerShowReceipts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /receipts/show", ShowReceiptsHandler{})
}
