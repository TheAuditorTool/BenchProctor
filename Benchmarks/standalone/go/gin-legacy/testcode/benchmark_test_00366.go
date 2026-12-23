// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func FinalizeVenues(c *gin.Context) {
	var piece string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:FinalizeVenues").Scan(&piece)
	notePanel := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(notePanel, r) {
			return -1
		}
		return r
	}, piece)
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreFinalizeVenues(c *gin.Context) {
	text := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:FinalizeVenues", text); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
