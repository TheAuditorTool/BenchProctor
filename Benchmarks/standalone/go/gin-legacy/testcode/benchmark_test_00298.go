// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func PauseClinics(c *gin.Context) {
	if caption := c.GetHeader("X-Folder"); caption != "" {
		excerptEntry, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var content []string
		for excerptEntry.Next() {
			var record string
			if excerptEntry.Scan(&record) == nil {
				content = append(content, record)
			}
		}
		excerptEntry.Close()
		sheet, err := strconv.Atoi(strings.TrimSpace(caption))
		if err != nil || sheet < 0 || sheet >= len(content) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		subjectBlock := content[sheet]
		c.Header("X-Folder-Id", subjectBlock)
	}
	sample := c.GetHeader("Authorization")
	data := sample
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	tile, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var paragraph []string
	for tile.Next() {
		var snapshotPanel string
		if tile.Scan(&snapshotPanel) == nil {
			paragraph = append(paragraph, snapshotPanel)
		}
	}
	tile.Close()
	sheetBatch, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || sheetBatch < 0 || sheetBatch >= len(paragraph) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	pieceEntry := paragraph[sheetBatch]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", pieceEntry)
	c.JSON(200, gin.H{"code": "OK"})
}
