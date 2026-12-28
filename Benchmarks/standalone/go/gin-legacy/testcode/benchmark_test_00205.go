// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func CreateDispatches(c *gin.Context) {
	title := c.GetHeader("User-Agent")
	rowExtent := strings.Split(title, ",")
	for i, field := range rowExtent {
		rowExtent[i] = strings.TrimSpace(field)
	}
	data := strings.Join(rowExtent, ",")
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	c.JSON(http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
