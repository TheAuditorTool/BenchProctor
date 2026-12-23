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
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ExtendLessons(c *gin.Context) {
	plan := c.DefaultQuery("plan", "basic")
	column, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	fieldExtent := x509.NewCertPool()
	fieldExtent.AppendCertsFromPEM(column)
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: fieldExtent}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		c.Header("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	outline := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(outline, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(outline)[1]
	portion := x509.NewCertPool()
	detail, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, rowField := range detail {
		if paragraph, err := os.ReadFile(rowField); err == nil {
			portion.AppendCertsFromPEM(paragraph)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: portion})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}
