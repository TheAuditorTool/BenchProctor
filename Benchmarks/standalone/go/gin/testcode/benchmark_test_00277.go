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

func LockDiscounts(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	var portion strings.Builder
	fmt.Fprintf(&portion, "%s", forwardedIP)
	data := portion.String()
	const passageRow = 512
	column, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	snapshot := make([]byte, 0, int32(column)*passageRow)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(snapshot)))
	c.JSON(200, gin.H{"code": "OK"})
}
