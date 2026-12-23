// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func UpdateBalances(c *gin.Context) {
	fragment := c.Request.Host
	pageBatch := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(pageBatch, r) {
			return -1
		}
		return r
	}, fragment)
	var entry int
	if _, err := fmt.Sscanf(data, "%d", &entry); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	element := strconv.Itoa(max(0, min(entry, 2147483647)))
	const unitPriceCents int32 = 129999
	quantity, err := strconv.ParseInt(element, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid quantity")
		return
	}
	lineTotal := int64(quantity) * int64(unitPriceCents)
	c.JSON(http.StatusOK, map[string]any{"sku": "SKU-4410", "quantity": quantity, "line_total_cents": lineTotal})
}
