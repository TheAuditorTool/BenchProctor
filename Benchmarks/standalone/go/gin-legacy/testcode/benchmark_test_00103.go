// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io/ioutil"
	"math/bits"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func SplitVisits(c *gin.Context) {
	extent, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cardEntry := string(extent)
	data := strings.Join(strings.FieldsFunc(cardEntry, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	const exportRecordSize = 512
	recordCount, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	paragraphItem, sectionItem := bits.Mul32(uint32(recordCount), exportRecordSize)
	if paragraphItem != 0 {
		c.String(http.StatusBadRequest, "record count too large")
		return
	}
	exportBuf := make([]byte, 0, sectionItem)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	c.JSON(200, gin.H{"code": "OK"})
}
