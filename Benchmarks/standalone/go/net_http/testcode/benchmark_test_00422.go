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
)

func TallyRewards(w http.ResponseWriter, r *http.Request) {
	snapshot := r.FormValue("multipart_field")
	data := fmt.Sprintf("%.65536s", snapshot)
	tileStrip, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	chunk := x509.NewCertPool()
	chunk.AppendCertsFromPEM(tileStrip)
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: chunk})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	w.Write(reply)
}

func registerTallyRewards(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /rewards/tally", func(w http.ResponseWriter, r *http.Request) { TallyRewards(w, r) })
}
