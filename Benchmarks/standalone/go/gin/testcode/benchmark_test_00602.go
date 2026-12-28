// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ArchiveWarehouses(c *gin.Context) {
	remark := c.Query("id")
	var data string
	if len(remark) > 0 {
		data = remark
	} else {
		data = "default"
	}
	if contract := c.GetHeader("X-Contract"); contract != "" {
		passageGroup, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var block []string
		for passageGroup.Next() {
			var field string
			if passageGroup.Scan(&field) == nil {
				block = append(block, field)
			}
		}
		passageGroup.Close()
		subjectExtent, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || subjectExtent < 0 || subjectExtent >= len(block) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		elementCard := block[subjectExtent]
		c.Header("X-Contract-Id", elementCard)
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
