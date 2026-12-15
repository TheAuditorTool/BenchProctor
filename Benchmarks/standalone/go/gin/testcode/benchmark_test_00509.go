// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type SplitKitsHandler struct{}

func (SplitKitsHandler) handle(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SplitKits").Scan(&storedValue)
	data := storedValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	trustedSettings.Store("partner_callback_host", data)
	c.JSON(200, gin.H{"code": "OK"})
}

type StoreSplitKitsHandler struct{}

func (StoreSplitKitsHandler) handle(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SplitKits", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
