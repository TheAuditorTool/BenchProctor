// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type ReassignFulfillmentsHandler struct{}

func (ReassignFulfillmentsHandler) handle(c *gin.Context) {
	detail := c.GetHeader("X-Forwarded-Host")
	var orderTotal int32
	for _, field := range strings.Split(detail, ",") {
		var lineQty int32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		if lineQty < 0 || lineQty > math.MaxInt32-orderTotal {
			c.String(http.StatusBadRequest, "quantity out of range")
			return
		}
		orderTotal += lineQty
	}
	c.JSON(http.StatusOK, map[string]int32{"order_total": orderTotal})
}
