// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"github.com/gin-gonic/gin"
)

func BenchmarkTest00041(c *gin.Context) {
	fieldValue := c.PostForm("field")
	htmlOut := "<div>" + fieldValue + "</div>"
	c.Data(200, "text/html", []byte(htmlOut))
}
