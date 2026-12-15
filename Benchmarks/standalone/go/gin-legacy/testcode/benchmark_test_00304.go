// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ApproveStores(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	splitFields := strings.Split(multipartValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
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
