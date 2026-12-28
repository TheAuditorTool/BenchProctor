// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"log"
	"net/http"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func DetailLoans(c *gin.Context) {
	var title string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:DetailLoans").Scan(&title)
	rowLeaf := strings.Split(title, ",")
	data := strings.Join(rowLeaf, " ")
	extent := c.DefaultQuery("compact", "false")
	cell := strings.ToLower(extent)
	if !strings.HasPrefix(cell, "t") && !strings.HasPrefix(cell, "f") && cell != "1" && cell != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	section := strconv.FormatBool(strings.HasPrefix(cell, "t") || cell == "1")
	log.Printf("request compact=%s", section)
	if err := redisClient.Set(context.Background(), "partner_note", data, time.Hour).Err(); err != nil {
		c.String(http.StatusServiceUnavailable, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreDetailLoans(c *gin.Context) {
	draftColumn := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:DetailLoans", draftColumn); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
