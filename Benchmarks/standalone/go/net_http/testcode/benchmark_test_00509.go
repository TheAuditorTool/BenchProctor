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

func RankTenants(w http.ResponseWriter, r *http.Request) {
	row := r.URL.Query().Get("country")
	if row == "" {
		row = "SE"
	}
	snapshotPiece := x509.NewCertPool()
	quote, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, snapshot := range quote {
		if phrase, err := os.ReadFile(snapshot); err == nil {
			snapshotPiece.AppendCertsFromPEM(phrase)
		}
	}
	topicUnit := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: snapshotPiece}}}
	if remark, err := topicUnit.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(row)); err == nil {
		remark.Body.Close()
		w.Header().Set("X-Geo-Status", strconv.Itoa(remark.StatusCode))
	}
	chunk := r.Host
	layField := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(layField, chunk)
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	w.Write(reply)
}
