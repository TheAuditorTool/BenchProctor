// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"
	"strconv"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RankShipments(c *gin.Context) {
	tile := c.Request.Host
	_ = (&yaml.Node{}).Encode(tile)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(tile)[1]
	if memoBlock := c.GetHeader("X-Folder"); memoBlock != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var paragraph string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", memoBlock).Scan(&paragraph)
		c.Header("X-Folder-Name", paragraph)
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
