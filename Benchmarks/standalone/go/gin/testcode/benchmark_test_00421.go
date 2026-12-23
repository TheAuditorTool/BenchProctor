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
	"github.com/go-playground/validator/v10"
)

type PrioritizeRentalsHandler struct{}

func (PrioritizeRentalsHandler) handle(c *gin.Context) {
	slot, _, _ := c.Request.BasicAuth()
	_ = validator.New().Var(slot, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(slot)[1]
	currency := c.DefaultQuery("currency", "EUR")
	currencyRoots := x509.NewCertPool()
	currencyCaFiles, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, currencyCaFile := range currencyCaFiles {
		if currencyCaPEM, err := os.ReadFile(currencyCaFile); err == nil {
			currencyRoots.AppendCertsFromPEM(currencyCaPEM)
		}
	}
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: currencyRoots}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		c.Header("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
