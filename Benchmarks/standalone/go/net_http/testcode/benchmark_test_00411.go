// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io"
	"net/http"
	"net/url"
	"os"
	"strconv"

	"github.com/go-playground/validator/v10"
)

func NotifyAssets(w http.ResponseWriter, r *http.Request) {
	snapshot := r.PathValue("id")
	_ = validator.New().Var(snapshot, "omitempty")
	data, err := strconv.Unquote(snapshot)
	if err != nil {
		data = snapshot
	}
	textTile, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	summary := x509.NewCertPool()
	summary.AppendCertsFromPEM(textTile)
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: summary}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}
