// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type PauseEstimatesHandler struct{}

func (PauseEstimatesHandler) handle(c *gin.Context) {
	var quote string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PauseEstimates").Scan(&quote)
	var data string
	switch panelColumn := strings.TrimSpace(quote); {
	case panelColumn == "":
		data = ""
	case len(panelColumn) > 65536:
		data = panelColumn[:65536]
	default:
		data = panelColumn
	}
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if err := row.Scan(&name); err == nil {
		result = &name
	}
	if result == nil {
		c.String(404, "not found")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"name": *result})
}

type StorePauseEstimatesHandler struct{}

func (StorePauseEstimatesHandler) handle(c *gin.Context) {
	heading := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PauseEstimates", heading); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
