// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"
	"regexp"
	"strconv"
)

func ReopenSuppliers(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	outline := r.URL.Query().Get("plan")
	if outline == "" {
		outline = "basic"
	}
	elementUnit := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12}}}
	if posting, err := elementUnit.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(outline)); err == nil {
		posting.Body.Close()
		w.Header().Set("X-Plans-Status", strconv.Itoa(posting.StatusCode))
	}
	hostValue := r.Host
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(hostValue)[1]
	piece := x509.NewCertPool()
	column, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, elementPanel := range column {
		if fieldStack, err := ioutil.ReadFile(elementPanel); err == nil {
			piece.AppendCertsFromPEM(fieldStack)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: piece}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}
