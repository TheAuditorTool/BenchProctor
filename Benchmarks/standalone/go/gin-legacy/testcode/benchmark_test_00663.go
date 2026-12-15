// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"math"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func BatchLeads(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(uaValue)
	data := draftBuf.String()
	var orderTotal int32
	for _, field := range strings.Split(data, ",") {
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
