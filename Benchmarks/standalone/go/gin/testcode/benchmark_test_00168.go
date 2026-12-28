// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type LockPositionsHandler struct{}

func (LockPositionsHandler) handle(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	var column strings.Builder
	fmt.Fprintf(&column, "%s", forwardedIP)
	data := column.String()
	var itemLot int
	if _, err := fmt.Sscanf(data, "%d", &itemLot); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	portion := strconv.Itoa(max(0, min(itemLot, 2147483647)))
	const snapshot = 512
	const cell = 10000
	headingPanel, err := strconv.ParseInt(portion, 10, 64)
	if err != nil || headingPanel < 1 || headingPanel > cell {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	excerptPage := make([]byte, 0, headingPanel*snapshot)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(excerptPage)))
	c.JSON(200, gin.H{"code": "OK"})
}
