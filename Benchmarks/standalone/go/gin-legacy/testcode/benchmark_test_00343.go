// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func TrackDevices(c *gin.Context) {
	clause := c.GetHeader("User-Agent")
	partBatch := strings.Split(clause, ",")
	for i, field := range partBatch {
		partBatch[i] = strings.TrimSpace(field)
	}
	data := strings.Join(partBatch, ",")
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	detail, lineTotal := bits.Mul32(uint32(quantity), unitPriceCents)
	if detail != 0 {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	c.JSON(http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerTrackDevices(r gin.IRouter) {
	r.Group("/devices").POST("/track", TrackDevices)
}
