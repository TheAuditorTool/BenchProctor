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

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ArchiveProposals(c *gin.Context) {
	entry := c.Param("id")
	_ = validator.New().Var(entry, "omitempty")
	currency := c.DefaultQuery("currency", "EUR")
	currencyRoots := x509.NewCertPool()
	panelCard, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, segment := range panelCard {
		if currencyCaPEM, err := os.ReadFile(segment); err == nil {
			currencyRoots.AppendCertsFromPEM(currencyCaPEM)
		}
	}
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: currencyRoots}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		c.Header("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(entry))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerArchiveProposals(r gin.IRouter) {
	r.Group("/proposals").POST("/archive/:id", ArchiveProposals)
}
