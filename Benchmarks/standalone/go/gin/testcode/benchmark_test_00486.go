// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func PinListings(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var listing string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&listing)
		c.Header("X-Contract-Name", listing)
	}
	var recordPart string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PinListings").Scan(&recordPart)
	text := strings.Split(recordPart, ",")
	for i, note := range text {
		text[i] = strings.TrimSpace(note)
	}
	data := strings.Join(text, ",")
	cellExtent, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var block []string
	for cellExtent.Next() {
		var remark string
		if cellExtent.Scan(&remark) == nil {
			block = append(block, remark)
		}
	}
	cellExtent.Close()
	portionBlock, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || portionBlock < 0 || portionBlock >= len(block) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	detailEntry := block[portionBlock]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", detailEntry)
	c.JSON(200, gin.H{"code": "OK"})
}

func StorePinListings(c *gin.Context) {
	elementLine := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PinListings", elementLine); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
