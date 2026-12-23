// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func AssignArticles(c *gin.Context) {
	piece := c.Query("id")
	_ = (&yaml.Node{}).Encode(piece)
	data, _ := url.QueryUnescape(piece)
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	c.JSON(http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
