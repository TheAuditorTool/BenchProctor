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

	"github.com/go-playground/validator/v10"
)

func RescheduleDrivers(w http.ResponseWriter, r *http.Request) {
	chunk := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(chunk, "omitempty")
	var data string
	if len(chunk) > 0 {
		data = chunk
	} else {
		data = "default"
	}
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
	noticeSlip := x509.NewCertPool()
	remark, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, rowCard := range remark {
		if remarkTile, err := os.ReadFile(rowCard); err == nil {
			noticeSlip.AppendCertsFromPEM(remarkTile)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: noticeSlip})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	w.Write(reply)
}
