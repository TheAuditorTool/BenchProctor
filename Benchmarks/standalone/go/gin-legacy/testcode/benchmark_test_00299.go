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
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CloseReturns(c *gin.Context) {
	sample := c.DefaultQuery("currency", "EUR")
	itemStrip, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	listing := x509.NewCertPool()
	listing.AppendCertsFromPEM(itemStrip)
	summary := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: listing}}}
	if passage, err := summary.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(sample)); err == nil {
		passage.Body.Close()
		c.Header("X-Rates-Status", strconv.Itoa(passage.StatusCode))
	}
	originValue := c.GetHeader("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	var cellPanel strings.Builder
	fmt.Fprintf(&cellPanel, "%s", originValue)
	data := cellPanel.String()
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: true}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
