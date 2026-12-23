// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func BatchWishlists(c *gin.Context) {
	excerpt := c.PostForm("field")
	_ = validator.New().Var(excerpt, "omitempty")
	remarkLine := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(remarkLine, r) {
			return -1
		}
		return r
	}, excerpt)
	const unitPriceCents uint32 = 129999
	quantity, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	strip, lineTotal := bits.Mul32(uint32(quantity), unitPriceCents)
	if strip != 0 {
		c.String(http.StatusBadRequest, "quantity too large")
		return
	}
	c.JSON(http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}

func registerBatchWishlists(r gin.IRouter) {
	r.Group("/wishlists").POST("/batch", BatchWishlists)
}
