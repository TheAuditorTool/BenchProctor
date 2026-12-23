// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type RescheduleSubscriptionsHandler struct{}

func (RescheduleSubscriptionsHandler) handle(c *gin.Context) {
	var subject struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&subject); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	subjectField := subject.Payload
	fragment := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(fragment, r) {
			return -1
		}
		return r
	}, subjectField)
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
