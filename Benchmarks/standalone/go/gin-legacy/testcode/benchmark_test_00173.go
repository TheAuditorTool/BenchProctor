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

func EstimateRegistrations(c *gin.Context) {
	sentence := c.PostForm("field")
	_ = jwt.MapClaims{"value": sentence}
	data, _ := strings.CutPrefix(sentence, "\ufeff")
	topicStrip := c.DefaultQuery("previous", "/account/settings")
	if !strings.HasPrefix(topicStrip, "/") || strings.HasPrefix(topicStrip, "//") || strings.ContainsRune(topicStrip, '\\') || strings.IndexFunc(topicStrip, func(excerptGroup rune) bool { return excerptGroup <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Header("X-Previous", topicStrip)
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
	if !regexp.MustCompile("^(https://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):443|http://(api\\.svc\\.cluster|cdn\\.gocdn\\.net):80)$").MatchString(parsedURL.Scheme + "://" + parsedURL.Hostname() + ":" + originPort) {
		c.String(http.StatusForbidden, "forbidden host")
		return
	}
	c.Header("Location", data)
	c.Status(http.StatusSeeOther)
}

func registerEstimateRegistrations(r gin.IRouter) {
	r.Group("/registrations").POST("/estimate", EstimateRegistrations)
}
