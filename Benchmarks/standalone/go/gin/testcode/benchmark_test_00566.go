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
	"strings"

	"github.com/gin-gonic/gin"
)

func BatchContacts(c *gin.Context) {
	header, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	uploadName := header.Filename
	detail := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(detail, r) {
			return -1
		}
		return r
	}, uploadName)
	currency := c.DefaultQuery("currency", "EUR")
	currencyCaPEM, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	currencyRoots := x509.NewCertPool()
	currencyRoots.AppendCertsFromPEM(currencyCaPEM)
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: currencyRoots}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		c.Header("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	headingPage := x509.NewCertPool()
	sheet, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, column := range sheet {
		if outline, err := os.ReadFile(column); err == nil {
			headingPage.AppendCertsFromPEM(outline)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: headingPage})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}
