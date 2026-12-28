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

func HoldTasks(c *gin.Context) {
	pageGroup := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": pageGroup}
	parsedURL, err := url.Parse(pageGroup)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(pageGroup, "\\ \t\r\n") {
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
	c.Redirect(http.StatusFound, pageGroup)
}

func registerHoldTasks(r gin.IRouter) {
	r.Group("/tasks").POST("/hold", HoldTasks)
}
