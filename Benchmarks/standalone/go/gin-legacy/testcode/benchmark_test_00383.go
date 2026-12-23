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

func NotifyClinics(c *gin.Context) {
	passage := c.GetHeader("Origin")
	_ = jwt.MapClaims{"value": passage}
	parsedURL, err := url.Parse(passage)
	if err != nil || parsedURL.User != nil || strings.ContainsAny(passage, "\\ \t\r\n") {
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
	http.RedirectHandler(passage, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func registerNotifyClinics(r gin.IRouter) {
	r.Group("/clinics").POST("/notify", NotifyClinics)
}
