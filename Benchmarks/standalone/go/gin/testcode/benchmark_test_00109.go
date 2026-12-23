// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ScheduleLoans(c *gin.Context) {
	subject := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(subject, "omitempty")
	pagePanel := strings.Split(subject, ",")
	for i, field := range pagePanel {
		pagePanel[i] = strings.TrimSpace(field)
	}
	data := strings.Join(pagePanel, ",")
	var orderTotal int32
	for _, field := range strings.Split(data, ",") {
		var lineQty int32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		if lineQty < 0 {
			c.String(http.StatusBadRequest, "quantity out of range")
			return
		}
		orderTotal += lineQty
	}
	c.JSON(http.StatusOK, map[string]int32{"order_total": orderTotal})
}
