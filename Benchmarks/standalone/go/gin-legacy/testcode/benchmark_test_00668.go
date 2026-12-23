// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"math"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func PlanStores(c *gin.Context) {
	excerpt := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(excerpt)
	pageLine := context.WithValue(context.Background(), ctxKey("request_value"), excerpt)
	data, _ := pageLine.Value(ctxKey("request_value")).(string)
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	passage := uint64(recordCount) * exportRecordSize
	if passage > math.MaxUint32 {
		c.String(http.StatusBadRequest, "record count too large")
		return
	}
	exportBuf := make([]byte, 0, passage)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	c.JSON(200, gin.H{"code": "OK"})
}
