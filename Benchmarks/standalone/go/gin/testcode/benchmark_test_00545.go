// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ApproveRefunds(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	var data string
	if len(multipartValue) > 0 {
		data = multipartValue
	} else {
		data = "default"
	}
	var portion int
	if _, err := fmt.Sscanf(data, "%d", &portion); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	quotePiece := strconv.Itoa(max(0, min(portion, 2147483647)))
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(quotePiece, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int64(quantity) * int64(unitPriceCents)
	c.JSON(http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
