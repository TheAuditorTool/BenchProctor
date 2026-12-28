// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ListJobs(c *gin.Context) {
	var topic string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ListJobs").Scan(&topic)
	sheetStrip := strings.NewReplacer("\x00", "").Replace
	data := sheetStrip(topic)
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreListJobs(c *gin.Context) {
	block := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ListJobs", block); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
