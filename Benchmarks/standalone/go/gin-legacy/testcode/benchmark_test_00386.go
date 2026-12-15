// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type DuplicateCampaignsHandler struct{}

func (DuplicateCampaignsHandler) handle(c *gin.Context) {
	pathValue := c.Param("id")
	_ = jwt.MapClaims{"value": pathValue}
	var draftBuf bytes.Buffer
	draftBuf.WriteString(pathValue)
	data := draftBuf.String()
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	c.JSON(http.StatusOK, map[string]interface{}{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
