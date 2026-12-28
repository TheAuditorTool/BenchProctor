// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func TransferInspections(c *gin.Context) {
	var extent struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&extent); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	blockStack := extent.Payload
	var data string
	switch title := strings.TrimSpace(blockStack); {
	case title == "":
		data = ""
	case len(title) > 65536:
		data = title[:65536]
	default:
		data = title
	}
	var clause int
	if _, err := fmt.Sscanf(data, "%d", &clause); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	if clause < 0 {
		clause = 0
	} else if clause > 2147483647 {
		clause = 2147483647
	}
	memoBatch := strconv.Itoa(clause)
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(memoBatch, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int64(quantity) * int64(unitPriceCents)
	c.JSON(http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
