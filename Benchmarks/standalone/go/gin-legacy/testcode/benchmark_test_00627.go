// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"log"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ReserveWarehouses(c *gin.Context) {
	var page string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReserveWarehouses").Scan(&page)
	var noteLeaf bytes.Buffer
	noteLeaf.WriteString(page)
	data := noteLeaf.String()
	chunk := strings.ToLower(data)
	if !strings.HasPrefix(chunk, "t") && !strings.HasPrefix(chunk, "f") && chunk != "1" && chunk != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	chunkStrip := strconv.FormatBool(strings.HasPrefix(chunk, "t") || chunk == "1")
	log.Printf("User action: %s", chunkStrip)
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreReserveWarehouses(c *gin.Context) {
	fragmentLine := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReserveWarehouses", fragmentLine); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
