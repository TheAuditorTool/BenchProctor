// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func UnlockFleets(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:UnlockFleets").Scan(&storedValue)
	data, unquoteErr := strconv.Unquote(storedValue)
	if unquoteErr != nil {
		data = storedValue
	}
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(ch rune) bool { return ch <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	processed := data
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(processed) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

func registerUnlockFleets(r gin.IRouter) {
	r.Group("/fleets").POST("/unlock", UnlockFleets)
	r.Group("/fleets").POST("/unlock/draft", StoreUnlockFleets)
}

func StoreUnlockFleets(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:UnlockFleets", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
