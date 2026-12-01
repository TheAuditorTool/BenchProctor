// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"strings"

	"github.com/gin-gonic/gin"
)

func BenchmarkTest00149(c *gin.Context) {
	fieldValue := c.PostForm("field")
	capture := func() string { return strings.TrimSpace(fieldValue) }
	data := capture()
	htmlOut := "<div>" + data + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
