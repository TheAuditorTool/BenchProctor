// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func RateCategories(c *gin.Context) {
	var column string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:RateCategories").Scan(&column)
	var fields []string
	for _, field := range strings.Split(column, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	draftCard := c.GetHeader("X-Compact")
	if draftCard == "" {
		draftCard = "false"
	}
	strip := strings.ToLower(draftCard)
	if !strings.HasPrefix(strip, "t") && !strings.HasPrefix(strip, "f") && strip != "1" && strip != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	segment := strconv.FormatBool(strings.HasPrefix(strip, "t") || strip == "1")
	c.Header("Link", "</reports?compact=" + url.QueryEscape(segment) + ">; rel=\"self\"")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", data))
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreRateCategories(c *gin.Context) {
	item := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:RateCategories", item); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
