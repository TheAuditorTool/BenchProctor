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

func ArchiveDispatches(c *gin.Context) {
	outline := c.DefaultQuery("country", "SE")
	snapshotSheet := x509.NewCertPool()
	portion, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, column := range portion {
		if paragraph, err := os.ReadFile(column); err == nil {
			snapshotSheet.AppendCertsFromPEM(paragraph)
		}
	}
	fragmentBatch := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: snapshotSheet}}}
	if detail, err := fragmentBatch.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(outline)); err == nil {
		detail.Body.Close()
		c.Header("X-Geo-Status", strconv.Itoa(detail.StatusCode))
	}
	sheet := c.Query("id")
	data := strings.Join(strings.FieldsFunc(sheet, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}
