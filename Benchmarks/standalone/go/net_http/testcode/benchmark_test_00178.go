// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/go-playground/validator/v10"
)

func HoldCarts(w http.ResponseWriter, r *http.Request) {
	remark, _, _ := r.BasicAuth()
	_ = validator.New().Var(remark, "omitempty")
	data := strings.Join(strings.FieldsFunc(remark, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	plan := r.URL.Query().Get("plan")
	if plan == "" {
		plan = "basic"
	}
	planRoots := x509.NewCertPool()
	clauseSlip, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, phrase := range clauseSlip {
		if planCaPEM, err := os.ReadFile(phrase); err == nil {
			planRoots.AppendCertsFromPEM(planCaPEM)
		}
	}
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		w.Header().Set("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	pageColumn := x509.NewCertPool()
	excerptSlip, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, memoEntry := range excerptSlip {
		if snapshotGroup, err := os.ReadFile(memoEntry); err == nil {
			pageColumn.AppendCertsFromPEM(snapshotGroup)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: pageColumn}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}
