// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UpdateCampaigns(c *gin.Context) {
	draft := c.Param("id")
	_ = validator.New().Var(draft, "omitempty")
	var data string
	if len(draft) > 0 {
		data = draft
	} else {
		data = "default"
	}
	currency := c.DefaultQuery("currency", "EUR")
	currencyCaPEM, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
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
	rowUnit, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	entry := x509.NewCertPool()
	entry.AppendCertsFromPEM(rowUnit)
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: entry})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}
