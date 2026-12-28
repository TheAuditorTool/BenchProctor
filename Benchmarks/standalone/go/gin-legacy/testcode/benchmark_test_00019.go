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

func ReassignPromotions(c *gin.Context) {
	listing := c.DefaultQuery("currency", "EUR")
	tileStack, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	passage := x509.NewCertPool()
	passage.AppendCertsFromPEM(tileStack)
	strip := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "rates.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: passage}}}
	if title, err := strip.Get("https://rates.svc.internal/v1/current?currency=" + url.QueryEscape(listing)); err == nil {
		title.Body.Close()
		c.Header("X-Rates-Status", strconv.Itoa(title.StatusCode))
	}
	originValue := c.GetHeader("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	var entryLeaf strings.Builder
	fmt.Fprintf(&entryLeaf, "%s", originValue)
	data := entryLeaf.String()
	summary, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	memoPage := x509.NewCertPool()
	memoPage.AppendCertsFromPEM(summary)
	client := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{InsecureSkipVerify: false, RootCAs: memoPage}}}
	resp, err := client.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
