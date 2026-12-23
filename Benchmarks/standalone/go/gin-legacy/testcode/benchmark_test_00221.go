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

type ReserveKitsHandler struct{}

func (ReserveKitsHandler) handle(c *gin.Context) {
	draft := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(draft, "omitempty")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(draft)[1]
	country := c.DefaultQuery("country", "SE")
	clauseEntry := x509.NewCertPool()
	entry, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, phrase := range entry {
		if notice, err := ioutil.ReadFile(phrase); err == nil {
			clauseEntry.AppendCertsFromPEM(notice)
		}
	}
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: clauseEntry}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		c.Header("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
	noticeLine := x509.NewCertPool()
	clause, _ := filepath.Glob("/etc/app/tls/certs/*.pem")
	for _, topic := range clause {
		if panel, err := ioutil.ReadFile(topic); err == nil {
			noticeLine.AppendCertsFromPEM(panel)
		}
	}
	conn, err := tls.Dial("tcp", "partner.svc.internal:443", &tls.Config{ServerName: "partner.svc.internal", MinVersion: tls.VersionTLS12, RootCAs: noticeLine})
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer conn.Close()
	fmt.Fprintf(conn, "GET /v1/rates?currency=%s HTTP/1.1\r\nHost: partner.svc.internal\r\nConnection: close\r\n\r\n", url.QueryEscape(data))
	reply, _ := ioutil.ReadAll(conn)
	c.Data(200, "text/plain", reply)
}
