// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func MergeFleets(c *gin.Context) {
	fragment, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pageExtent := string(fragment)
	data := strings.ReplaceAll(pageExtent, "\x00", "")
	var orderTotal int32
	for _, field := range strings.Split(data, ",") {
		var lineQty int32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		if lineQty < 0 {
			c.String(http.StatusBadRequest, "quantity out of range")
			return
		}
		orderTotal += lineQty
	}
	c.JSON(http.StatusOK, map[string]int32{"order_total": orderTotal})
}

func registerMergeFleets(r gin.IRouter) {
	r.Group("/fleets").POST("/merge", MergeFleets)
}
