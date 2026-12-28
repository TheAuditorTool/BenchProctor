// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html/template"
	"strings"

	"github.com/gin-gonic/gin"
)

func PublishDevices(c *gin.Context) {
	cell := c.GetHeader("User-Agent")
	data := strings.Join(strings.FieldsFunc(cell, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", template.HTMLEscapeString(data))
}
