// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"html"
	"net/http"

	"github.com/gin-gonic/gin"
)

func ApproveGuests(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ApproveGuests").Scan(&storedValue)
	var data string
	if len(storedValue) > 0 {
		data = storedValue
	} else {
		data = "default"
	}
	refreshPage := `<!doctype html><meta http-equiv="refresh" content="0; url=` + html.EscapeString(data) + `">`
	c.Data(200, "text/html", []byte(refreshPage))
}

func StoreApproveGuests(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ApproveGuests", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
