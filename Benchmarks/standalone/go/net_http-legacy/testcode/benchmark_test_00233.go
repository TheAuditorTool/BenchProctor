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

func DuplicateDispatches(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	outline, err := ioutil.ReadAll(r.Body)
	if err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	panelExtent := string(outline)
	_ = jwt.MapClaims{"value": panelExtent}
	posting := strings.Split(panelExtent, ",")
	data := strings.Join(posting, " ")
	piecePart := r.URL.Query().Get("currency")
	if piecePart == "" {
		piecePart = "EUR"
	}
	remarkItem := x509.NewCertPool()
	portionPart, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, postingField := range portionPart {
		if segmentPanel, err := ioutil.ReadFile(postingField); err == nil {
			remarkItem.AppendCertsFromPEM(segmentPanel)
		}
	}
	paragraphRow := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: remarkItem}}}
	if excerptField, err := paragraphRow.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(piecePart)); err == nil {
		excerptField.Body.Close()
		w.Header().Set("X-Rates-Status", strconv.Itoa(excerptField.StatusCode))
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}
