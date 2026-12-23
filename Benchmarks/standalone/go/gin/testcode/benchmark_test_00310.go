// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ResumeWarranties(c *gin.Context) {
	sheet := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": sheet})
	data, _ := strings.CutPrefix(sheet, "\ufeff")
	const memoExtent = 50
	var subject uint32
	for range strings.Split(data, ",") {
		var entry uint32
		subject, entry = bits.Add32(subject, 1, 0)
		if entry != 0 {
			c.String(http.StatusBadRequest, "too many recipients")
			return
		}
	}
	if subject > memoExtent {
		c.String(http.StatusBadRequest, "too many recipients")
		return
	}
	c.JSON(http.StatusOK, map[string]uint32{"queued": subject})
}
