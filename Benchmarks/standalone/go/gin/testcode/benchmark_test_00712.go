// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func PinPromotions(c *gin.Context) {
	block := c.Query("id")
	var data string
	if len(block) > 0 {
		data = block
	} else {
		data = "default"
	}
	if contract := c.GetHeader("X-Contract"); contract != "" {
		detailPiece, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
		if err != nil {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var remark []string
		for detailPiece.Next() {
			var text string
			if detailPiece.Scan(&text) == nil {
				remark = append(remark, text)
			}
		}
		detailPiece.Close()
		note, err := strconv.Atoi(strings.TrimSpace(contract))
		if err != nil || note < 0 || note >= len(remark) {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		pieceItem := remark[note]
		c.Header("X-Contract-Id", pieceItem)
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
	if err := gormDB.Delete(&document{}, recordID).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
