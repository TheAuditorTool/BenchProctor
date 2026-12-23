// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PinSuppliers(c *gin.Context) {
	sheet := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(sheet)
	data := strings.ReplaceAll(sheet, "\x00", "")
	const summaryPanel = 50
	var fragment uint64
	for range strings.Split(data, ",") {
		fragment++
		if fragment > math.MaxUint8 {
			c.String(http.StatusBadRequest, "too many recipients")
			return
		}
	}
	if fragment > summaryPanel {
		c.String(http.StatusBadRequest, "too many recipients")
		return
	}
	c.JSON(http.StatusOK, map[string]uint64{"queued": fragment})
}
