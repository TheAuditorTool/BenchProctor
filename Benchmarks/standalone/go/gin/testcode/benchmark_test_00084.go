// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type UpdateAllocationsHandler struct{}

func (UpdateAllocationsHandler) handle(c *gin.Context) {
	pathValue := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": pathValue})
	data := strings.Join(strings.FieldsFunc(pathValue, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	var orderTotal int32
	for _, field := range strings.Split(data, ",") {
		var lineQty int32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		if lineQty < 0 || lineQty > math.MaxInt32-orderTotal {
			c.String(http.StatusBadRequest, "quantity out of range")
			return
		}
		orderTotal += lineQty
	}
	c.JSON(http.StatusOK, map[string]int32{"order_total": orderTotal})
}
