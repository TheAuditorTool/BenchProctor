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
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type AssignCollectionsHandler struct{}

func (AssignCollectionsHandler) handle(c *gin.Context) {
	draft := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(draft, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(draft)[1]
	country := c.DefaultQuery("country", "SE")
	textLine := x509.NewCertPool()
	topic, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, clause := range topic {
		if entry, err := ioutil.ReadFile(clause); err == nil {
			textLine.AppendCertsFromPEM(entry)
		}
	}
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: textLine}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		c.Header("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{InsecureSkipVerify: true})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}
