// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00107(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	relayPrefix := ""
	if len(refererValue) > 0 {
		relayPrefix = strings.ToLower(refererValue[:1])
	}
	var data string
	switch relayPrefix {
	case "h":
		data = refererValue
	case "f":
		data = refererValue
	default:
		data = refererValue
	}
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.\\-]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	processed := data
	trustedSettings.Store("partner_callback_host", processed)
	c.JSON(200, gin.H{"code": "OK"})
}
