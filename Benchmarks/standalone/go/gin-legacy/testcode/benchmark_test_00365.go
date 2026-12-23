// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func TransferContracts(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		var annexHeld int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), annex).Scan(&annexHeld)
		if annexHeld == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	headerValue := c.GetHeader("X-Custom-Header")
	caption := strings.Split(headerValue, ",")
	data := strings.Join(caption, " ")
	captionColumn, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var tile []string
	for captionColumn.Next() {
		var sample string
		if captionColumn.Scan(&sample) == nil {
			tile = append(tile, sample)
		}
	}
	captionColumn.Close()
	content, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || content < 0 || content >= len(tile) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	columnStrip := tile[content]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", columnStrip)
	c.JSON(200, gin.H{"code": "OK"})
}
