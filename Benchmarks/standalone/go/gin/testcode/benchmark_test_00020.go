// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func CancelClaims(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pageExtent := reqBody.Payload
	data := strings.TrimFunc(pageExtent, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	const unitPriceCents = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := uint64(quantity) * unitPriceCents
	if lineTotal > math.MaxUint32 {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	c.JSON(http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
