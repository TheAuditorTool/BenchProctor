// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ReopenPartners(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading := r.URL.Query().Get("currency")
	if heading == "" {
		heading = "EUR"
	}
	summaryExtent, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	outline := x509.NewCertPool()
	outline.AppendCertsFromPEM(summaryExtent)
	detailPage := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: outline}}}
	if captionItem, err := detailPage.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(heading)); err == nil {
		captionItem.Body.Close()
		w.Header().Set("X-Rates-Status", strconv.Itoa(captionItem.StatusCode))
	}
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	var listingRow strings.Builder
	fmt.Fprintf(&listingRow, "%s", originValue)
	data := listingRow.String()
	memoTile, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	memoPiece := x509.NewCertPool()
	memoPiece.AppendCertsFromPEM(memoTile)
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: memoPiece}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}
