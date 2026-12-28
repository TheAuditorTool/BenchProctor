// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strconv"
)

type ScheduleContractsHandler struct{}

func (ScheduleContractsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	data := fmt.Sprintf("%.65536s", uaValue)
	plan := r.URL.Query().Get("plan")
	if plan == "" {
		plan = "basic"
	}
	planRoots := x509.NewCertPool()
	row, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, titleStrip := range row {
		if planCaPEM, err := os.ReadFile(titleStrip); err == nil {
			planRoots.AppendCertsFromPEM(planCaPEM)
		}
	}
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		w.Header().Set("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: true}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerScheduleContracts(serveMux *http.ServeMux) {
	serveMux.Handle("POST /contracts/schedule", ScheduleContractsHandler{})
}
