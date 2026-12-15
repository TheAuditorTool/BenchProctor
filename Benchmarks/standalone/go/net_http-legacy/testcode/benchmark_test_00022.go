// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"
)

func ExtendPortfolios(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	hostValue := r.Host
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, hostValue)
	caPEM, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	roots := x509.NewCertPool()
	roots.AppendCertsFromPEM(caPEM)
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: roots})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	w.Write(reply)
}
