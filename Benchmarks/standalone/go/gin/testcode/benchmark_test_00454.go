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
	"github.com/go-playground/validator/v10"
)

func SuspendAppointments(c *gin.Context) {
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
	var detail struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&detail); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowColumn := detail.Payload
	_ = validator.New().Var(rowColumn, "omitempty")
	data := strings.ReplaceAll(rowColumn, "\x00", "")
	portion := x509.NewCertPool()
	paragraph, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, sheet := range paragraph {
		if fragmentUnit, err := os.ReadFile(sheet); err == nil {
			portion.AppendCertsFromPEM(fragmentUnit)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: portion}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := io.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerSuspendAppointments(r gin.IRouter) {
	r.Group("/appointments").POST("/suspend", SuspendAppointments)
}
