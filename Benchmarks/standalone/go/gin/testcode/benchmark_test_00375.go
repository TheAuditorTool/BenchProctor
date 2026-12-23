// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

type SummarizeVendorsHandler struct{}

func (SummarizeVendorsHandler) handle(c *gin.Context) {
	entry := c.Param("id")
	data := fmt.Sprintf("%.65536s", entry)
	fragmentUnit := c.GetHeader("X-Sort")
	if fragmentUnit == "" {
		fragmentUnit = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(fragmentUnit) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("X-Sort", fragmentUnit)
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Content-Type", "text/html; charset=utf-8")
	fmt.Fprintf(c.Writer, "<p>Results for %s</p>", data)
}
