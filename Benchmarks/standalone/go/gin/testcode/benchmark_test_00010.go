// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"io"
	"math/bits"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ArchiveChannels(c *gin.Context) {
	element, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	textPanel := string(element)
	data := strings.ReplaceAll(textPanel, "\x00", "")
	var orderTotal uint32
	for _, field := range strings.Split(data, ",") {
		var lineQty uint32
		if _, err := fmt.Sscan(field, &lineQty); err != nil {
			c.String(http.StatusBadRequest, "invalid quantity")
			return
		}
		var subject uint32
		orderTotal, subject = bits.Add32(orderTotal, lineQty, 0)
		if subject != 0 {
			c.String(http.StatusBadRequest, "order total too large")
			return
		}
	}
	c.JSON(http.StatusOK, map[string]uint32{"order_total": orderTotal})
}
