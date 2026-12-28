// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func NotifyDeliveries(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var sentence string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&sentence)
		c.Header("X-Contract-Name", sentence)
	}
	var detailCard string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:NotifyDeliveries").Scan(&detailCard)
	block := strings.Split(detailCard, ",")
	for i, text := range block {
		block[i] = strings.TrimSpace(text)
	}
	data := strings.Join(block, ",")
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreNotifyDeliveries(c *gin.Context) {
	listing := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:NotifyDeliveries", listing); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
