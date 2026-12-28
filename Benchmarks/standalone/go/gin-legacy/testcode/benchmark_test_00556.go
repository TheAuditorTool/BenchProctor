// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func DetailCredits(c *gin.Context) {
	if folder := c.GetHeader("X-Folder"); folder != "" {
		var detailLot int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), folder).Scan(&detailLot)
		if detailLot == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var folderLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&folderLabel)
		c.Header("X-Folder-Name", folderLabel)
	}
	chunkItem := c.GetHeader("Authorization")
	data := chunkItem
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(data)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	type document struct{ ID int }
	if err := gormDB.Where("owner = ?", sessionUser(c.Request)).Delete(&document{}, recordID).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
