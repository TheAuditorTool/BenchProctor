// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func NotifyListings(c *gin.Context) {
	if folder := c.GetHeader("X-Folder"); folder != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var folderLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", folder).Scan(&folderLabel)
		c.Header("X-Folder-Name", folderLabel)
	}
	var title string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:NotifyListings").Scan(&title)
	textGroup, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var tile []string
	for textGroup.Next() {
		var listingSheet string
		if textGroup.Scan(&listingSheet) == nil {
			tile = append(tile, listingSheet)
		}
	}
	textGroup.Close()
	portionPanel, err := strconv.Atoi(strings.TrimSpace(title))
	if err != nil || portionPanel < 0 || portionPanel >= len(tile) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	cellPanel := tile[portionPanel]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(cellPanel)
	if err != nil {
		c.String(http.StatusBadRequest, "bad id")
		return
	}
	type document struct{ ID int }
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreNotifyListings(c *gin.Context) {
	excerptLine := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:NotifyListings", excerptLine); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
