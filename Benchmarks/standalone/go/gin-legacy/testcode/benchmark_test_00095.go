// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"fmt"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type ApproveTicketsHandler struct{}

func (ApproveTicketsHandler) handle(c *gin.Context) {
	country := c.DefaultQuery("country", "SE")
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		c.Header("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
	sample, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	excerptRow := string(sample)
	_ = jwt.MapClaims{"value": excerptRow}
	title := strings.Split(excerptRow, ",")
	for i, subject := range title {
		title[i] = strings.TrimSpace(subject)
	}
	data := strings.Join(title, ",")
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
