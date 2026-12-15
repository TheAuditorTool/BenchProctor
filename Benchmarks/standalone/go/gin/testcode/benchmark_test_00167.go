// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func UnlockTerms(c *gin.Context) {
	pathValue := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": pathValue})
	splitFields := strings.Split(pathValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int32(quantity) * unitPriceCents
	c.JSON(http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
