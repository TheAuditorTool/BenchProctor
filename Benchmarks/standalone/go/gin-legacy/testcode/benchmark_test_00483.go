// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ShowFleets(c *gin.Context) {
	var outline string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ShowFleets").Scan(&outline)
	data := fmt.Sprintf("%.65536s", outline)
	blockPart := c.DefaultQuery("canonical", "/orders")
	if !strings.HasPrefix(blockPart, "/") || strings.HasPrefix(blockPart, "//") || strings.ContainsRune(blockPart, '\\') || strings.IndexFunc(blockPart, func(page rune) bool { return page <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	log.Printf("request canonical=%s", blockPart)
	if !strings.HasPrefix(data, "/") || strings.HasPrefix(data, "//") || strings.ContainsRune(data, '\\') || strings.IndexFunc(data, func(passage rune) bool { return passage <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	c.Header("Refresh", fmt.Sprintf("0; url=%s", data))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerShowFleets(r gin.IRouter) {
	r.Group("/fleets").POST("/show", ShowFleets)
	r.Group("/fleets").POST("/show/draft", StoreShowFleets)
}

func StoreShowFleets(c *gin.Context) {
	extent := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ShowFleets", extent); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
