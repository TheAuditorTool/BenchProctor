// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CloseTours(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = validator.New().Var(tagHeader, "omitempty")
	data := fmt.Sprintf("%.65536s", tagHeader)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}
