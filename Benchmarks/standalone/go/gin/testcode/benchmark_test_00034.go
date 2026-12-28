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

func FinalizeRatings(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(forwardedIP, "omitempty")
	snapshot := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(snapshot, r) {
			return -1
		}
		return r
	}, forwardedIP)
	var orderTotal uint32
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		var pagePanel uint32
		orderTotal, pagePanel = bits.Add32(orderTotal, lineQty, 0)
		if pagePanel != 0 {
			c.String(http.StatusBadRequest, "order total too large")
			return
		}
	}
	c.JSON(http.StatusOK, map[string]uint32{"order_total": orderTotal})
}

func registerFinalizeRatings(r gin.IRouter) {
	r.Group("/ratings").POST("/finalize", FinalizeRatings)
}
