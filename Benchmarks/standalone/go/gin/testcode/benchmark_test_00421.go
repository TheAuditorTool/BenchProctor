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

	"github.com/gin-gonic/gin"
)

func ReassignCategories(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReassignCategories").Scan(&storedValue)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(storedValue)[1]
	paragraph := c.DefaultQuery("country", "SE")
	elementRow, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	item := x509.NewCertPool()
	item.AppendCertsFromPEM(elementRow)
	note := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: item}}}
	if stripCard, err := note.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(paragraph)); err == nil {
		stripCard.Body.Close()
		c.Header("X-Geo-Status", strconv.Itoa(stripCard.StatusCode))
	}
	blockRow := x509.NewCertPool()
	contentUnit, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, headingBatch := range contentUnit {
		if clauseUnit, err := os.ReadFile(headingBatch); err == nil {
			blockRow.AppendCertsFromPEM(clauseUnit)
		}
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: blockRow}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func StoreReassignCategories(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReassignCategories", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
