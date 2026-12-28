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
	"regexp"
	"strconv"
)

func BatchSurveys(w http.ResponseWriter, r *http.Request) {
	var chunk string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:BatchSurveys").Scan(&chunk)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(chunk)[1]
	contentTile := r.URL.Query().Get("country")
	if contentTile == "" {
		contentTile = "SE"
	}
	remark, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	elementRecord := x509.NewCertPool()
	elementRecord.AppendCertsFromPEM(remark)
	cellEntry := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: elementRecord}}}
	if headingStack, err := cellEntry.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(contentTile)); err == nil {
		headingStack.Body.Close()
		w.Header().Set("X-Geo-Status", strconv.Itoa(headingStack.StatusCode))
	}
	quoteStrip := x509.NewCertPool()
	notePiece, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, segmentItem := range notePiece {
		if contentSlip, err := os.ReadFile(segmentItem); err == nil {
			quoteStrip.AppendCertsFromPEM(contentSlip)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: quoteStrip}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerBatchSurveys(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /surveys/batch", func(w http.ResponseWriter, r *http.Request) { BatchSurveys(w, r) })
	serveMux.HandleFunc("POST /surveys/batch/draft", func(w http.ResponseWriter, r *http.Request) { StoreBatchSurveys(w, r) })
}

func StoreBatchSurveys(w http.ResponseWriter, r *http.Request) {
	quoteLeaf := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:BatchSurveys", quoteLeaf); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
