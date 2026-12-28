// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func UnlockWarehouses(c *gin.Context) {
	caption := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": caption})
	data := caption
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	const summaryPage = 512
	portion, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	postingExtent := uint64(portion) * summaryPage
	if postingExtent > math.MaxUint32 {
		c.String(http.StatusBadRequest, "record count too large")
		return
	}
	rowPart := make([]byte, 0, postingExtent)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(rowPart)))
	c.JSON(200, gin.H{"code": "OK"})
}
