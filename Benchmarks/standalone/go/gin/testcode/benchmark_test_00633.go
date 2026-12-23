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
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ActivateSeasons(c *gin.Context) {
	var sheet string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ActivateSeasons").Scan(&sheet)
	extentSlip := strings.Split(sheet, ",")
	for i, portion := range extentSlip {
		extentSlip[i] = strings.TrimSpace(portion)
	}
	data := strings.Join(extentSlip, ",")
	currency := c.DefaultQuery("currency", "EUR")
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		c.Header("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	outline := x509.NewCertPool()
	slot, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, pieceBatch := range slot {
		if paragraph, err := os.ReadFile(pieceBatch); err == nil {
			outline.AppendCertsFromPEM(paragraph)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: outline}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func StoreActivateSeasons(c *gin.Context) {
	column := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ActivateSeasons", column); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
