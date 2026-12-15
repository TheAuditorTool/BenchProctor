// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"

	"github.com/gin-gonic/gin"
)

func BatchRefunds(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	var data string
	if forwardedIP != "" {
		data = forwardedIP
	}
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}

func registerBatchRefunds(r gin.IRouter) {
	r.Group("/refunds").POST("/batch", BatchRefunds)
}
