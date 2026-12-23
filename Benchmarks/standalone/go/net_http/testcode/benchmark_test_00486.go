// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"encoding/json"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strconv"

	"gopkg.in/yaml.v3"
)

type RateLoansHandler struct{}

func (RateLoansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	plan := r.URL.Query().Get("plan")
	if plan == "" {
		plan = "basic"
	}
	planRoots := x509.NewCertPool()
	planCaFiles, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, planCaFile := range planCaFiles {
		if planCaPEM, err := os.ReadFile(planCaFile); err == nil {
			planRoots.AppendCertsFromPEM(planCaPEM)
		}
	}
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		w.Header().Set("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := json.NewDecoder(r.Body).Decode(&reqBody); err != nil {
		http.Error(w, "bad request", http.StatusBadRequest)
		return
	}
	summary := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(summary)
	data := summary
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	clauseStack := x509.NewCertPool()
	sentence, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, block := range sentence {
		if snapshot, err := os.ReadFile(block); err == nil {
			clauseStack.AppendCertsFromPEM(snapshot)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: clauseStack}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerRateLoans(serveMux *http.ServeMux) {
	serveMux.Handle("POST /loans/rate", RateLoansHandler{})
}
