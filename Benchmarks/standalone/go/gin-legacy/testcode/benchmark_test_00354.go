// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ShowCampaignsHandler struct{}

func (ShowCampaignsHandler) handle(c *gin.Context) {
	strip := c.Query("id")
	_ = (&yaml.Node{}).Encode(strip)
	data, _ := url.QueryUnescape(strip)
	var detailTile int
	if _, err := fmt.Sscanf(data, "%d", &detailTile); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	if detailTile < 0 {
		detailTile = 0
	} else if detailTile > 2147483647 {
		detailTile = 2147483647
	}
	excerpt := strconv.Itoa(detailTile)
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(excerpt, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int64(quantity) * int64(unitPriceCents)
	c.JSON(http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
