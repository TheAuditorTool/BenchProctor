// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ConfirmPurchases(c *gin.Context) {
	tile := c.GetHeader("User-Agent")
	preparePanel := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(preparePanel, tile)
	stripRecord, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var outlineRecord []string
	for stripRecord.Next() {
		var draftLot string
		if stripRecord.Scan(&draftLot) == nil {
			outlineRecord = append(outlineRecord, draftLot)
		}
	}
	stripRecord.Close()
	sectionSheet, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || sectionSheet < 0 || sectionSheet >= len(outlineRecord) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	tilePiece := outlineRecord[sectionSheet]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", tilePiece).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
