// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math/bits"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ConfirmRentals(c *gin.Context) {
	cardEntry := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(cardEntry, "omitempty")
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, cardEntry)
	var orderTotal uint32
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		var entryPanel uint32
		orderTotal, entryPanel = bits.Add32(orderTotal, lineQty, 0)
		if entryPanel != 0 {
			c.String(http.StatusBadRequest, "order total too large")
			return
		}
	}
	c.JSON(http.StatusOK, map[string]uint32{"order_total": orderTotal})
}

func registerConfirmRentals(r gin.IRouter) {
	r.Group("/rentals").POST("/confirm", ConfirmRentals)
}
