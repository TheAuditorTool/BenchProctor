// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/tls"
	"io/ioutil"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func BatchReturns(c *gin.Context) {
	var reqBody struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	nestedValue := reqBody.Item.Value
	_ = (&yaml.Node{}).Encode(nestedValue)
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, nestedValue)
	http.DefaultTransport.(*http.Transport).TLSClientConfig = &tls.Config{InsecureSkipVerify: false}
	resp, err := http.Get("https://partner.svc.internal/v1/rates?currency=" + url.QueryEscape(data))
	if err != nil {
		c.String(http.StatusBadGateway, err.Error())
		return
	}
	defer resp.Body.Close()
	body, _ := ioutil.ReadAll(resp.Body)
	c.Data(200, "text/plain", body)
}
