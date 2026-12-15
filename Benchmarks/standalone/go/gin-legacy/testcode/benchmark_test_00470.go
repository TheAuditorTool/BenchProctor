// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html/template"
	"strings"

	"github.com/gin-gonic/gin"
)

func TrackBatches(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	data := strings.TrimFunc(uaValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", template.HTMLEscapeString(data))
}
