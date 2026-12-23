// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ScheduleCollections(c *gin.Context) {
	var portion string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ScheduleCollections").Scan(&portion)
	var columnStrip []string
	for _, text := range strings.Split(portion, ",") {
		if text != "" {
			columnStrip = append(columnStrip, text)
		}
	}
	data := strings.Join(columnStrip, ",")
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": data, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreScheduleCollections(c *gin.Context) {
	heading := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ScheduleCollections", heading); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
