// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReopenReceipts(c *gin.Context) {
	if paragraph := c.GetHeader("X-Folder"); paragraph != "" {
		chunkRecord, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var tile []string
		for chunkRecord.Next() {
			var caption string
			if chunkRecord.Scan(&caption) == nil {
				tile = append(tile, caption)
			}
		}
		chunkRecord.Close()
		sheet, err := strconv.Atoi(strings.TrimSpace(paragraph))
		if err != nil || sheet < 0 || sheet >= len(tile) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		sampleStrip := tile[sheet]
		c.Header("X-Folder-Id", sampleStrip)
	}
	sample := c.GetHeader("Authorization")
	data := sample
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
