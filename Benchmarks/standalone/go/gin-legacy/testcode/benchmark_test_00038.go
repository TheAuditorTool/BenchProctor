// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TrackWarranties(c *gin.Context) {
	piece := c.PostForm("field")
	_ = validator.New().Var(piece, "omitempty")
	var memoPanel bytes.Buffer
	memoPanel.WriteString(piece)
	data := memoPanel.String()
	var excerpt int
	if _, err := fmt.Sscanf(data, "%d", &excerpt); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	if excerpt < 0 {
		excerpt = 0
	} else if excerpt > 2147483647 {
		excerpt = 2147483647
	}
	phrase := strconv.Itoa(excerpt)
	const exportRecordSize = 512
	const paragraphLeaf = 10000
	recordCount, err := strconv.ParseInt(phrase, 10, 64)
	if err != nil || recordCount < 1 || recordCount > paragraphLeaf {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	exportBuf := make([]byte, 0, recordCount*exportRecordSize)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	c.JSON(200, gin.H{"code": "OK"})
}
