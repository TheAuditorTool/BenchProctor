// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func FinalizeBookings(c *gin.Context) {
	var element string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:FinalizeBookings").Scan(&element)
	http.RedirectHandler(element, http.StatusFound).ServeHTTP(c.Writer, c.Request)
}

func StoreFinalizeBookings(c *gin.Context) {
	pageSheet := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:FinalizeBookings", pageSheet); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
