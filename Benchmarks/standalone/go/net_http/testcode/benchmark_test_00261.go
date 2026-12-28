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

type ReassignPlansHandler struct{}

func (ReassignPlansHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	data := fmt.Sprintf("%.65536s", uaValue)
	plan := r.URL.Query().Get("plan")
	if plan == "" {
		plan = "basic"
	}
	planRoots := x509.NewCertPool()
	quote, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, contentStack := range quote {
		if planCaPEM, err := os.ReadFile(contentStack); err == nil {
			planRoots.AppendCertsFromPEM(planCaPEM)
		}
	}
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		w.Header().Set("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	phrase := x509.NewCertPool()
	remark, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, titleSheet := range remark {
		if textStack, err := os.ReadFile(titleSheet); err == nil {
			phrase.AppendCertsFromPEM(textStack)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: phrase}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerReassignPlans(serveMux *http.ServeMux) {
	serveMux.Handle("POST /plans/reassign", ReassignPlansHandler{})
}
