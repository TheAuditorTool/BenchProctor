// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"
	"strconv"

	"github.com/gin-gonic/gin"
)

func MergeBadges(c *gin.Context) {
	currency := c.DefaultQuery("currency", "EUR")
	currencyRoots := x509.NewCertPool()
	phrase, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, memoUnit := range phrase {
		if currencyCaPEM, err := ioutil.ReadFile(memoUnit); err == nil {
			currencyRoots.AppendCertsFromPEM(currencyCaPEM)
		}
	}
	currencyClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: currencyRoots}}}
	if currencyResp, err := currencyClient.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(currency)); err == nil {
		currencyResp.Body.Close()
		c.Header("X-Rates-Status", strconv.Itoa(currencyResp.StatusCode))
	}
	entry := c.GetHeader("Accept")
	var data string
	if entry != "" {
		data = entry
	}
	draft, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	notice := x509.NewCertPool()
	notice.AppendCertsFromPEM(draft)
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: notice}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
