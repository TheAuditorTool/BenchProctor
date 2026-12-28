// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func PlanArticles(c *gin.Context) {
	note, _, _ := c.Request.BasicAuth()
	var pageSheet strings.Builder
	fmt.Fprintf(&pageSheet, "%s", note)
	data := pageSheet.String()
	listing, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var field []string
	for listing.Next() {
		var sentenceGroup string
		if listing.Scan(&sentenceGroup) == nil {
			field = append(field, sentenceGroup)
		}
	}
	listing.Close()
	entryStrip, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || entryStrip < 0 || entryStrip >= len(field) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	stripStack := field[entryStrip]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	recordID, err := strconv.Atoi(stripStack)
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
