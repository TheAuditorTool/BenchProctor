// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ListPartners(c *gin.Context) {
	remark := c.GetHeader("X-Custom-Header")
	data := remark
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if contract := c.GetHeader("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var detailLine string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&detailLine)
		c.Header("X-Contract-Name", detailLine)
	}
	sentence, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var panelCard []string
	for sentence.Next() {
		var contentUnit string
		if sentence.Scan(&contentUnit) == nil {
			panelCard = append(panelCard, contentUnit)
		}
	}
	sentence.Close()
	segmentGroup, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || segmentGroup < 0 || segmentGroup >= len(panelCard) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	detailGroup := panelCard[segmentGroup]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(detailGroup)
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

func registerListPartners(r gin.IRouter) {
	r.Group("/partners").POST("/list", ListPartners)
}
