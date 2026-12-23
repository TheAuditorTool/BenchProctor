// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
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

func PauseTasks(w http.ResponseWriter, r *http.Request) {
	_, subject, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	partPiece := subject.Filename
	var section bytes.Buffer
	section.WriteString(partPiece)
	data := section.String()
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
	element := x509.NewCertPool()
	snapshot, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, snapshotGroup := range snapshot {
		if sentence, err := os.ReadFile(snapshotGroup); err == nil {
			element.AppendCertsFromPEM(sentence)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: element})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	w.Write(reply)
}
