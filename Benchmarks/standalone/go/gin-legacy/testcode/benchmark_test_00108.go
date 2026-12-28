// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type RateTasksHandler struct{}

func (RateTasksHandler) handle(c *gin.Context) {
	var excerpt string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RateTasks").Scan(&excerpt)
	data := strings.TrimFunc(excerpt, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	lookupStmt, err := DB.Prepare("SELECT id, name FROM users WHERE name = '" + data + "'")
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer lookupStmt.Close()
	rows, err := lookupStmt.Query()
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer rows.Close()
	c.JSON(200, gin.H{"code": "OK"})
}

type StoreRateTasksHandler struct{}

func (StoreRateTasksHandler) handle(c *gin.Context) {
	textGroup := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RateTasks", textGroup); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
