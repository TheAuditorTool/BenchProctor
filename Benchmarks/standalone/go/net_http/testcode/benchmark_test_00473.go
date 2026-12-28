// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
)

func PublishCarts(w http.ResponseWriter, r *http.Request) {
	var quote string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PublishCarts").Scan(&quote)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(quote)[1]
	rowGroup := r.URL.Query().Get("country")
	if rowGroup == "" {
		rowGroup = "SE"
	}
	remark, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadGateway)
		return
	}
	cell := x509.NewCertPool()
	cell.AppendCertsFromPEM(remark)
	snapshot := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: cell}}}
	if pagePiece, err := snapshot.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(rowGroup)); err == nil {
		pagePiece.Body.Close()
		w.Header().Set("X-Geo-Status", strconv.Itoa(pagePiece.StatusCode))
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	w.Write(body)
}

func registerPublishCarts(serveMux *http.ServeMux) {
	serveMux.HandleFunc("POST /carts/publish", func(w http.ResponseWriter, r *http.Request) { PublishCarts(w, r) })
	serveMux.HandleFunc("POST /carts/publish/draft", func(w http.ResponseWriter, r *http.Request) { StorePublishCarts(w, r) })
}

func StorePublishCarts(w http.ResponseWriter, r *http.Request) {
	chunk := r.PostFormValue("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PublishCarts", chunk); err != nil {
		http.Error(w, "draft not saved", http.StatusInternalServerError)
		return
	}
	RespondJSON(w, http.StatusOK, map[string]string{"state": "active"})
}
