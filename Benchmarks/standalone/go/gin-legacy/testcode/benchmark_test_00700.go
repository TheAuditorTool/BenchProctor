// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io/ioutil"
	"net/http"
	"net/url"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
)

func TransferClinics(c *gin.Context) {
	listing := c.DefaultQuery("plan", "basic")
	contentPiece := &http.Client{Transport: &http.Transport{TLSClientConfig: &tls.Config{ServerName: "plans.svc.internal", MinVersion: tls.VersionTLS12}}}
	if passage, err := contentPiece.Get("https://plans.svc.internal/v1/current?plan=" + url.QueryEscape(listing)); err == nil {
		passage.Body.Close()
		c.Header("X-Plans-Status", strconv.Itoa(passage.StatusCode))
	}
	hostValue := c.Request.Host
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(hostValue)[1]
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
