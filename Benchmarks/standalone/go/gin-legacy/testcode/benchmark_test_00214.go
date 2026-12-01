// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"

	"github.com/gin-gonic/gin"
	"github.com/microcosm-cc/bluemonday"
)

func BenchmarkTest00214(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	data := fmt.Sprintf("%s", forwardedIP)
	processed := bluemonday.UGCPolicy().Sanitize(data)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", processed)
}
