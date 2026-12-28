// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"log"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type ApproveDriversHandler struct{}

func (ApproveDriversHandler) handle(c *gin.Context) {
	tile := c.DefaultQuery("sort", "created")
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(tile) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	log.Printf("request sort=%s", tile)
	var chunkItem string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ApproveDrivers").Scan(&chunkItem)
	posting := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(posting, r) {
			return -1
		}
		return r
	}, chunkItem)
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}

type StoreApproveDriversHandler struct{}

func (StoreApproveDriversHandler) handle(c *gin.Context) {
	paragraph := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ApproveDrivers", paragraph); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
