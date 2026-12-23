// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ReassignPromotions(c *gin.Context) {
	text := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": text})
	var topicSlip strings.Builder
	fmt.Fprintf(&topicSlip, "%s", text)
	data := topicSlip.String()
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	block := uint64(recordCount) * exportRecordSize
	if block > math.MaxUint32 {
		c.String(http.StatusBadRequest, "record count too large")
		return
	}
	exportBuf := make([]byte, 0, block)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	c.JSON(200, gin.H{"code": "OK"})
}
