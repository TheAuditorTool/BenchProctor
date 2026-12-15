// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/tls"
	"fmt"
	"io"
	"net/http"
	"net/url"
)

func ArchiveTickets(w http.ResponseWriter, r *http.Request) {
	uaValue := r.Header.Get("User-Agent")
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), uaValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	w.Write(reply)
}

func registerArchiveTickets(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /tickets/archive", func(w http.ResponseWriter, r *http.Request) { ArchiveTickets(w, r) })
}
