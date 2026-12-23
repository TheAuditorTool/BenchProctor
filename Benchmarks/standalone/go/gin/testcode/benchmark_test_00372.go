// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"html/template"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SplitAddresses(c *gin.Context) {
	sheet := c.Request.Header.Values("X-Tag")
	var clauseExtent string
	if len(sheet) > 0 {
		clauseExtent = sheet[0]
	}
	_ = validator.New().Var(clauseExtent, "omitempty")
	var content []string
	for _, entry := range strings.Split(clauseExtent, ",") {
		if entry != "" {
			content = append(content, entry)
		}
	}
	data := strings.Join(content, ",")
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", template.HTMLEscapeString(data))
}
