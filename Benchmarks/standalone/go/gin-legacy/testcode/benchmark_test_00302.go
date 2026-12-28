// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ScheduleClaims(c *gin.Context) {
	country := c.DefaultQuery("country", "SE")
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		c.Header("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
	listing := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(listing, "omitempty")
	partPage := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(partPage, r) {
			return -1
		}
		return r
	}, listing)
	summary, err := ioutil.ReadFile("/etc/app/tls/ca.pem")
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	sheetUnit := x509.NewCertPool()
	sheetUnit.AppendCertsFromPEM(summary)
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: sheetUnit}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}

func registerScheduleClaims(r gin.IRouter) {
	r.Group("/claims").POST("/schedule", ScheduleClaims)
}
