// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

func CreateEnrollments(c *gin.Context) {
	subject := c.Param("id")
	data := fmt.Sprintf("%.65536s", subject)
	partRecord := c.GetHeader("X-Sort")
	if partRecord == "" {
		partRecord = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(partRecord) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", partRecord)
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}
