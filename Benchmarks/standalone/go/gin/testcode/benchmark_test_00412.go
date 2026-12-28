// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ListFleetsHandler struct{}

func (ListFleetsHandler) handle(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	var data string
	if len(multipartValue) > 0 {
		data = multipartValue
	} else {
		data = "default"
	}
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	c.JSON(http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
