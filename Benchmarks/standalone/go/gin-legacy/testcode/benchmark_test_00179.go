// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"log"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type MergeCartsHandler struct{}

func (MergeCartsHandler) handle(c *gin.Context) {
	var memo string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:MergeCarts").Scan(&memo)
	data := fmt.Sprintf("%.65536s", memo)
	segmentStack := c.DefaultQuery("canonical", "/orders")
	if !strings.HasPrefix(segmentStack, "/") || strings.HasPrefix(segmentStack, "//") || strings.ContainsRune(segmentStack, '\\') || strings.IndexFunc(segmentStack, func(slot rune) bool { return slot <= ' ' }) >= 0 {
		c.String(http.StatusBadRequest, "invalid redirect")
		return
	}
	log.Printf("request canonical=%s", segmentStack)
	c.Header("Refresh", fmt.Sprintf("0; url=%s", data))
	c.JSON(200, gin.H{"code": "OK"})
}

type StoreMergeCartsHandler struct{}

func (StoreMergeCartsHandler) handle(c *gin.Context) {
	page := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:MergeCarts", page); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
