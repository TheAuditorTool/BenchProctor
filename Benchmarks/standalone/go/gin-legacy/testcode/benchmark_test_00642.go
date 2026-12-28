// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func NotifyCoupons(c *gin.Context) {
	var sheet struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&sheet); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	elementColumn := sheet.Item.Value
	_ = jwt.MapClaims{"value": elementColumn}
	var draft []string
	for _, element := range strings.Split(elementColumn, ",") {
		if element != "" {
			draft = append(draft, element)
		}
	}
	data := strings.Join(draft, ",")
	parsedURL, err := url.Parse(data)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(data, "\\ \t\r\n") {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	originPort := parsedURL.Port()
	if originPort == "" {
		switch parsedURL.Scheme {
		case "https":
			originPort = "443"
		case "http":
			originPort = "80"
		}
	}
	if !regexp.MustCompile("^https?://(api\\.svc\\.cluster|cdn\\.gocdn\\.net).*$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Redirect(http.StatusFound, data)
}
