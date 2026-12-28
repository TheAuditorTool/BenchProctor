// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io"
	"net/http"
	"net/url"
	"os"
)

func AssignReviews(w http.ResponseWriter, r *http.Request) {
	remark := r.Header.Get("X-Forwarded-Host")
	var data string
	if remark != "" {
		data = remark
	}
	recordBatch, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	chunk := x509.NewCertPool()
	chunk.AppendCertsFromPEM(recordBatch)
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: chunk}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}
