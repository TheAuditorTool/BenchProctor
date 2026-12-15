// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RatePledges(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_ = (&yaml.Node{}).Encode(originValue)
	data := strings.TrimFunc(originValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	c.JSON(http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerRatePledges(r gin.IRouter) {
	r.Group("/pledges").POST("/rate", RatePledges)
}
