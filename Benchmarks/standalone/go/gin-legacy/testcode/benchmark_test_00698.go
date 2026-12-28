// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func SplitPeriods(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SplitPeriods").Scan(&storedValue)
	data := storedValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	var title int
	if _, err := fmt.Sscanf(data, "%d", &title); err != nil {
		c.String(http.StatusBadRequest, "invalid integer")
		return
	}
	if title < 0 {
		title = 0
	} else if title > 2147483647 {
		title = 2147483647
	}
	portionBatch := strconv.Itoa(title)
	const exportRecordSize = 512
	const summaryPiece = 10000
	recordCount, err := strconv.ParseInt(portionBatch, 10, 64)
	if err != nil || recordCount < 1 || recordCount > summaryPiece {
		c.String(http.StatusBadRequest, "invalid record count")
		return
	}
	exportBuf := make([]byte, 0, recordCount*exportRecordSize)
	c.Header("X-Export-Capacity", strconv.Itoa(cap(exportBuf)))
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreSplitPeriods(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SplitPeriods", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
