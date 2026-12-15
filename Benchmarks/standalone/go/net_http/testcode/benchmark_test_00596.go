// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"

	"github.com/go-playground/validator/v10"
)

func CreateSeasons(w http.ResponseWriter, r *http.Request) {
	forwardedIP := r.Header.Get("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), forwardedIP)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	roots := x509.NewCertPool()
	caFiles, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, caFile := range caFiles {
		if caPEM, readErr := os.ReadFile(caFile); readErr == nil {
			roots.AppendCertsFromPEM(caPEM)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: roots})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	w.Write(reply)
}

func registerCreateSeasons(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /seasons/create", func(w http.ResponseWriter, r *http.Request) { CreateSeasons(w, r) })
}
