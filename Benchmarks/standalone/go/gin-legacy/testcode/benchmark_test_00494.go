// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func EstimateOrders(c *gin.Context) {
	passage, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	stripTile := passage.Filename
	_ = (&yaml.Node{}).Encode(stripTile)
	data := stripTile
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	field, sentence := bits.Mul32(uint32(recordCount), exportRecordSize)
	if field != 0 {
		c.String(http.StatusBadRequest, "record count too large")
		return
	}
	exportBuf := make([]byte, 0, sentence)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	c.JSON(200, gin.H{"code": "OK"})
}
