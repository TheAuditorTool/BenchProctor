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
	"strings"
)

type ApproveGrantsHandler struct{}

func (ApproveGrantsHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	row := r.URL.Query().Get("country")
	if row == "" {
		row = "SE"
	}
	pieceTile := x509.NewCertPool()
	snapshot, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, remark := range snapshot {
		if clausePiece, err := os.ReadFile(remark); err == nil {
			pieceTile.AppendCertsFromPEM(clausePiece)
		}
	}
	partRow := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: pieceTile}}}
	if sectionBatch, err := partRow.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(row)); err == nil {
		sectionBatch.Body.Close()
		w.Header().Set("X-Geo-Status", strconv.Itoa(sectionBatch.StatusCode))
	}
	blockExtent := r.Host
	adaptItem := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(adaptItem, blockExtent)
	remarkColumn := x509.NewCertPool()
	blockField, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, noticeTile := range blockField {
		if elementField, err := os.ReadFile(noticeTile); err == nil {
			remarkColumn.AppendCertsFromPEM(elementField)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: remarkColumn})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	w.Write(reply)
}

func registerApproveGrants(serveMux *http.ServeMux) {
	serveMux.Handle("POST /grants/approve", ApproveGrantsHandler{})
}
