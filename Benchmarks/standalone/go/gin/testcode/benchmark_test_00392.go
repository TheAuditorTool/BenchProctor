// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ExtendBenefits(c *gin.Context) {
	var listing string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ExtendBenefits").Scan(&listing)
	var data string
	switch trimmed := strings.TrimSpace(listing); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	itemSlip := strings.ToLower(data)
	if !strings.HasPrefix(itemSlip, "t") && !strings.HasPrefix(itemSlip, "f") && itemSlip != "1" && itemSlip != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	segment := strconv.FormatBool(strings.HasPrefix(itemSlip, "t") || itemSlip == "1")
	fmt.Fprintln(os.Stderr, "user action: "+segment)
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreExtendBenefits(c *gin.Context) {
	item := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ExtendBenefits", item); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
