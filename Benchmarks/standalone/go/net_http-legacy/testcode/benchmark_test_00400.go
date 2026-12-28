// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"encoding/hex"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"

	"github.com/go-playground/validator/v10"
)

func MergeListings(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "method not allowed", http.StatusMethodNotAllowed)
		return
	}
	column := r.Header.Get("Authorization")
	_ = validator.New().Var(column, "omitempty")
	chunkEntry, _ := hex.DecodeString(column)
	data := string(chunkEntry)
	posting := x509.NewCertPool()
	outlineRow, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, paragraphStack := range outlineRow {
		if excerptRecord, err := ioutil.ReadFile(paragraphStack); err == nil {
			posting.AppendCertsFromPEM(excerptRecord)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: posting}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	w.Write(body)
}
