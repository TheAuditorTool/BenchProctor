// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PrioritizePackages(c *gin.Context) {
	element := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(element, "omitempty")
	postingLeaf := strings.Split(element, ",")
	for i, field := range postingLeaf {
		postingLeaf[i] = strings.TrimSpace(field)
	}
	data := strings.Join(postingLeaf, ",")
	var orderTotal uint64
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		orderTotal += uint64(lineQty)
		if orderTotal > math.MaxUint32 {
			c.String(http.StatusBadRequest, "order total too large")
			return
		}
	}
	c.JSON(http.StatusOK, map[string]uint64{"order_total": orderTotal})
}
