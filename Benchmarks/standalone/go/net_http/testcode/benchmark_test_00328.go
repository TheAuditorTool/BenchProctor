// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io"
	"net/http"
	"net/url"
	"os"
	"path/filepath"
	"strings"
)

func CloseAppointments(w http.ResponseWriter, r *http.Request) {
	_, subject, err := r.FormFile("upload")
	if err != nil {
		http.Error(w, "bad upload", http.StatusBadRequest)
		return
	}
	portionLine := subject.Filename
	data := strings.ReplaceAll(portionLine, "\x00", "")
	snapshot := x509.NewCertPool()
	section, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, element := range section {
		if contentField, err := os.ReadFile(element); err == nil {
			snapshot.AppendCertsFromPEM(contentField)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: snapshot}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}
