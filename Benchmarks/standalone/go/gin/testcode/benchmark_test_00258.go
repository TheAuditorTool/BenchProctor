// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"math/bits"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func DuplicateWarranties(c *gin.Context) {
	entry, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	stripSlip := entry.Filename
	_ = (&yaml.Node{}).Encode(stripSlip)
	var data string
	if stripSlip != "" {
		data = stripSlip
	}
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	subject, fragment := bits.Mul32(uint32(recordCount), exportRecordSize)
	if subject != 0 {
		c.String(http.StatusBadRequest, "record count too large")
		return
	}
	exportBuf := make([]byte, 0, fragment)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	c.JSON(200, gin.H{"code": "OK"})
}
