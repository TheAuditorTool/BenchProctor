// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"

	"github.com/go-playground/validator/v10"
)

func FinalizeParcels(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	pathValue := strings.TrimPrefix(r.URL.Path, "/parcels/finalize/")
	_ = validator.New().Var(pathValue, "omitempty")
	data := fmt.Sprintf("%.65536s", pathValue)
	piece, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	quoteGroup := x509.NewCertPool()
	quoteGroup.AppendCertsFromPEM(piece)
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: quoteGroup}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerFinalizeParcels(serveMux *http.ServeMux) {
	serveMux.HandleFunc("/parcels/finalize/", func(w http.ResponseWriter, r *http.Request) { FinalizeParcels(w, r) })
}
