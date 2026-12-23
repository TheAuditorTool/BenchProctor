// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func CloseShifts(c *gin.Context) {
	var subject struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&subject); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	subjectExtent := subject.Payload
	fragment := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(fragment, r) {
			return -1
		}
		return r
	}, subjectExtent)
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	c.JSON(http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
