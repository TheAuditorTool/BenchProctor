// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00274(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	trimField := func(v string) string { return strings.TrimSpace(v) }
	data := trimField(headerValue)
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}
