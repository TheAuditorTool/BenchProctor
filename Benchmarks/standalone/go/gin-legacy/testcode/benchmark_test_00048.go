// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00048(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	var data string
	if refererValue != "" {
		data = refererValue
	}
	processed := html.EscapeString(data)
	htmlOut := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
