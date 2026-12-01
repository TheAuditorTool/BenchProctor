// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00081(c *gin.Context) {
	userID := c.Query("id")
	capture := func() string { return strings.TrimSpace(userID) }
	data := capture()
	processed := html.EscapeString(data)
	htmlOut := "<div>" + processed + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
