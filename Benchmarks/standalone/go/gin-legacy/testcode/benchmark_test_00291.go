// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func BatchInvoices(c *gin.Context) {
	var portion string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:BatchInvoices").Scan(&portion)
	var titleLot []string
	for _, posting := range strings.Split(portion, ",") {
		if posting != "" {
			titleLot = append(titleLot, posting)
		}
	}
	data := strings.Join(titleLot, ",")
	remark := strings.ToLower(data)
	if !strings.HasPrefix(remark, "t") && !strings.HasPrefix(remark, "f") && remark != "1" && remark != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	memoUnit := strconv.FormatBool(strings.HasPrefix(remark, "t") || remark == "1")
	redisClient.HSet(context.Background(), "session:"+sessionUser(c.Request), map[string]interface{}{"display_name": memoUnit, "locale": "en"})
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreBatchInvoices(c *gin.Context) {
	heading := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:BatchInvoices", heading); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
