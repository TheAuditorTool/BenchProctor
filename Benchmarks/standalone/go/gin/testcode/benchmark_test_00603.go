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
	"gopkg.in/yaml.v3"
)

type MergeVenuesHandler struct{}

func (MergeVenuesHandler) handle(c *gin.Context) {
	plan := c.DefaultQuery("plan", "basic")
	planRoots := x509.NewCertPool()
	paragraph, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, passageCard := range paragraph {
		if planCaPEM, err := os.ReadFile(passageCard); err == nil {
			planRoots.AppendCertsFromPEM(planCaPEM)
		}
	}
	planClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: planRoots}}}
	if planResp, err := planClient.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(plan)); err == nil {
		planResp.Body.Close()
		c.Header("X-Plans-Status", strconv.Itoa(planResp.StatusCode))
	}
	entry := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(entry)
	var portionExtent []string
	for _, field := range strings.Split(entry, ",") {
		if field != "" {
			portionExtent = append(portionExtent, field)
		}
	}
	data := strings.Join(portionExtent, ",")
	rowRecord, err := os.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	headingUnit := x509.NewCertPool()
	headingUnit.AppendCertsFromPEM(rowRecord)
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: headingUnit})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := io.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}
