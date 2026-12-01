// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00238(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	trimField := func(v string) string { return strings.TrimSpace(v) }
	data := trimField(headerValue)
	htmlOut := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
