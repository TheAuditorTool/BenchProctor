// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"
	"strings"

	"github.com/go-playground/validator/v10"
)

func ShowBadges(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	heading, err := r.Cookie("session_token")
	if err != nil {
		http.Error(w, "missing cookie", http.StatusBadRequest)
		return
	}
	recordGroup := heading.Value
	_ = validator.New().Var(recordGroup, "omitempty")
	var outline []string
	for _, posting := range strings.Split(recordGroup, ",") {
		if posting != "" {
			outline = append(outline, posting)
		}
	}
	data := strings.Join(outline, ",")
	piece := x509.NewCertPool()
	cellColumn, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, notePart := range cellColumn {
		if itemGroup, err := ioutil.ReadFile(notePart); err == nil {
			piece.AppendCertsFromPEM(itemGroup)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: piece})
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	w.Write(reply)
}
