// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"strings"

	"github.com/gin-gonic/gin"
)

func LockBookings(c *gin.Context) {
	draft := c.GetHeader("User-Agent")
	data := strings.Join(strings.FieldsFunc(draft, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	processed := strings.ReplaceAll(strings.ReplaceAll(data, "<script>", ""), "</script>", "")
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", processed)
}

func registerLockBookings(r gin.IRouter) {
	r.Group("/bookings").POST("/lock", LockBookings)
}
