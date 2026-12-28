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

func ActivateLessons(w http.ResponseWriter, r *http.Request) {
	plan := r.URL.Query().Get("plan")
	if plan == "" {
		plan = "basic"
	}
	planCaPEM, err := os.ReadFile("/etc/app/tls/ca.pem")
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
	snapshot := r.PathValue("id")
	_ = validator.New().Var(snapshot, "omitempty")
	composeLine := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(composeLine, snapshot)
	textLot := x509.NewCertPool()
	remark, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, postingPiece := range remark {
		if passageField, err := os.ReadFile(postingPiece); err == nil {
			textLot.AppendCertsFromPEM(passageField)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: textLot}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}
