// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ExtendRosters(c *gin.Context) {
	textGroup := c.GetHeader("Origin")
	_ = jwt.MapClaims{"value": textGroup}
	parsedURL, err := url.Parse(textGroup)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(textGroup, "\\ \t\r\n") {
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
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("Refresh", fmt.Sprintf("0; url=%s", textGroup))
	c.JSON(200, gin.H{"code": "OK"})
}
