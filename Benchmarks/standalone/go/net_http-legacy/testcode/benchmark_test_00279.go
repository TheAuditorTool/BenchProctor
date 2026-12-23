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
)

func CreateInstallments(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	plan := r.URL.Query().Get("plan")
	if plan == "" {
		plan = "basic"
	}
	planCaPEM, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	planRoots := x509.NewCertPool()
	planRoots.AppendCertsFromPEM(planCaPEM)
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		w.Header().Set("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	heading := r.URL.Query().Get("id")
	var data string
	if len(heading) > 0 {
		data = heading
	} else {
		data = "default"
	}
	fragmentBlock := x509.NewCertPool()
	quote, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, excerpt := range quote {
		if row, err := ioutil.ReadFile(excerpt); err == nil {
			fragmentBlock.AppendCertsFromPEM(row)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: fragmentBlock}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}
