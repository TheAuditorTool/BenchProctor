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
	"path/filepath"
	"strconv"

	"github.com/gin-gonic/gin"
)

func EstimateCarts(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:EstimateCarts").Scan(&storedValue)
	data := fmt.Sprintf("%.65536s", storedValue)
	segment := c.DefaultQuery("country", "SE")
	remarkBlock := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12}}}
	if part, err := remarkBlock.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(segment)); err == nil {
		part.Body.Close()
		c.Header("X-Geo-Status", strconv.Itoa(part.StatusCode))
	}
	entry := x509.NewCertPool()
	excerptPage, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, pageLeaf := range excerptPage {
		if elementLine, err := os.ReadFile(pageLeaf); err == nil {
			entry.AppendCertsFromPEM(elementLine)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: entry}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func StoreEstimateCarts(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:EstimateCarts", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
