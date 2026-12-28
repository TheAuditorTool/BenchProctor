// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"math"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func SettleFacilities(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SettleFacilities").Scan(&storedValue)
	var quoteTile strings.Builder
	fmt.Fprintf(&quoteTile, "%s", storedValue)
	data := quoteTile.String()
	requested, err := strconv.ParseUint(data, 10, 32)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid size")
		return
	}
	sampleItem := uint64(requested) + 1
	if sampleItem > math.MaxUint32 {
		c.String(http.StatusBadRequest, "size too large")
		return
	}
	c.Header("X-Alloc-Size", strconv.FormatUint(sampleItem, 10))
}

func StoreSettleFacilities(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SettleFacilities", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
