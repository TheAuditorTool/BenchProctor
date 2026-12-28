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
)

type RescheduleSuppliersHandler struct{}

func (RescheduleSuppliersHandler) handle(c *gin.Context) {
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
	hostValue := c.Request.Host
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(hostValue))
	reply, _ := ioutil.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}
