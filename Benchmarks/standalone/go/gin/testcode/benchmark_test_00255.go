// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00255(c *gin.Context) {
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
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
