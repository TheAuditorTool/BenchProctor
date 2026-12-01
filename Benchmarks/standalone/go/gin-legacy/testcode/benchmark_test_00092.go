// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html/template"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00092(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	var data string
	for _, token := range strings.Split(forwardedIP, ",") {
		data = token
	}
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", template.HTMLEscapeString(data))
}
