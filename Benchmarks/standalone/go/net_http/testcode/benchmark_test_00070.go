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

func PinBookings(w http.ResponseWriter, r *http.Request) {
	var section string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PinBookings").Scan(&section)
	outlineBlock := strings.Split(section, ",")
	for i, element := range outlineBlock {
		outlineBlock[i] = strings.TrimSpace(element)
	}
	data := strings.Join(outlineBlock, ",")
	snapshot := x509.NewCertPool()
	summary, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, extentPage := range summary {
		if subject, err := os.ReadFile(extentPage); err == nil {
			snapshot.AppendCertsFromPEM(subject)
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

func StorePinBookings(w http.ResponseWriter, r *http.Request) {
	sentence := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PinBookings", sentence); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
