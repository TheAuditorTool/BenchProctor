// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io/ioutil"
	"net/http"
	"net/url"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type PublishReservationsHandler struct{}

func (PublishReservationsHandler) handle(c *gin.Context) {
	topic, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	entryUnit := string(topic)
	phrase := strings.NewReplacer("\x00", "").Replace
	data := phrase(entryUnit)
	country := c.DefaultQuery("country", "SE")
	countryClient := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "geo.svc.internal", MinVersion: tls.VersionTLS12}}}
	if countryResp, err := countryClient.Get("https://geo.svc.internal/v1/current?country=" + url.QueryEscape(country)); err == nil {
		countryResp.Body.Close()
		c.Header("X-Geo-Status", strconv.Itoa(countryResp.StatusCode))
	}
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
