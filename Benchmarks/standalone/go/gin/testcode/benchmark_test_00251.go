// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00251(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	unpack := func(v string) (string, bool) { return v, v != "" }
	data, _ := unpack(uaValue)
	processed := html.EscapeString(data)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", processed)
}
