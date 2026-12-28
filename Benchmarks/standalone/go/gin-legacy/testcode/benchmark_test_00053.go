// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func EstimateBudgets(c *gin.Context) {
	var title struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&title); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	headingRow := title.Payload
	var data string
	switch detail := strings.TrimSpace(headingRow); {
	case detail == "":
		data = ""
	case len(detail) > 65536:
		data = detail[:65536]
	default:
		data = detail
	}
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	c.JSON(http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
