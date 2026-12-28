// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"crypto/x509"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"path/filepath"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PriceDrivers(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	data := fmt.Sprintf("%.65536s", originValue)
	country := c.DefaultQuery("country", "SE")
	countryRoots := x509.NewCertPool()
	countryCaFiles, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, countryCaFile := range countryCaFiles {
		if countryCaPEM, err := ioutil.ReadFile(countryCaFile); err == nil {
			countryRoots.AppendCertsFromPEM(countryCaPEM)
		}
	}
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: countryRoots}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		c.Header("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
	fieldLeaf := x509.NewCertPool()
	elementStack, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, tilePiece := range elementStack {
		if entryPage, err := ioutil.ReadFile(tilePiece); err == nil {
			fieldLeaf.AppendCertsFromPEM(entryPage)
		}
	}
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false, RootCAs: fieldLeaf}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
