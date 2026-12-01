// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00272(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	data := forwardedIP
	if _, after, ok := strings.Cut(forwardedIP, ","); ok {
		data = after
	}
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
