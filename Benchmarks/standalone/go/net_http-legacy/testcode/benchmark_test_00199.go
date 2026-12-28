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

	"github.com/go-playground/validator/v10"
)

type ReviewClinicsHandler struct{}

func (ReviewClinicsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	originValue := r.Header.Get("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data := fmt.Sprintf("%.65536s", originValue)
	country := r.URL.Query().Get("country")
	if country == "" {
		country = "SE"
	}
	countryRoots := x509.NewCertPool()
	countryCaFiles, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, countryCaFile := range countryCaFiles {
		if countryCaPEM, err := ioutil.ReadFile(countryCaFile); err == nil {
			countryRoots.AppendCertsFromPEM(countryCaPEM)
		}
	}
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: countryRoots}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		w.Header().Set("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
	heading := x509.NewCertPool()
	captionLeaf, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, sentenceStrip := range captionLeaf {
		if subjectStack, err := ioutil.ReadFile(sentenceStrip); err == nil {
			heading.AppendCertsFromPEM(subjectStack)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: heading}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}

func registerReviewClinics(serveMux *http.ServeMux) {
	serveMux.Handle("/clinics/review", ReviewClinicsHandler{})
}
