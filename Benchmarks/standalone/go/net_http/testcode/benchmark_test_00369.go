// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io"
	"net/http"
	"net/url"
	"os"
	"strconv"
)

type RescheduleSegmentsHandler struct{}

func (RescheduleSegmentsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	data, err := strconv.Unquote(uaValue)
	if err != nil {
		data = uaValue
	}
	currency := r.URL.Query().Get("currency")
	if currency == "" {
		currency = "EUR"
	}
	quote, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	fragmentStack := x509.NewCertPool()
	fragmentStack.AppendCertsFromPEM(quote)
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: fragmentStack}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		w.Header().Set("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	phrase, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	pieceSlip := x509.NewCertPool()
	pieceSlip.AppendCertsFromPEM(phrase)
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: pieceSlip}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerRescheduleSegments(serveMux *http.ServeMux) {
	serveMux.Handle("POST /segments/reschedule", RescheduleSegmentsHandler{})
}
