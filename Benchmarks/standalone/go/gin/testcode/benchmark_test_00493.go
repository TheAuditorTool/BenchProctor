// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ResumeCampaigns(c *gin.Context) {
	var segment string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ResumeCampaigns").Scan(&segment)
	var fields []string
	for _, field := range strings.Split(segment, ",") {
		if field != "" {
			fields = append(fields, field)
		}
	}
	data := strings.Join(fields, ",")
	rowColumn := c.GetHeader("X-Compact")
	if rowColumn == "" {
		rowColumn = "false"
	}
	portion := strings.ToLower(rowColumn)
	if !strings.HasPrefix(portion, "t") && !strings.HasPrefix(portion, "f") && portion != "1" && portion != "0" {
		c.String(http.StatusBadRequest, "invalid boolean")
		return
	}
	element := strconv.FormatBool(strings.HasPrefix(portion, "t") || portion == "1")
	c.Header("Link", "</reports?compact=" + url.QueryEscape(element) + ">; rel=\"self\"")
	item := regexp.MustCompile("[\\r\\n]|[A-Za-z0-9]{4,}").ReplaceAllString(data, "****")
	auditLog, err := os.OpenFile("/var/log/app/audit.log", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer auditLog.Close()
	auditLog.WriteString(fmt.Sprintf("user action: %s\n", item))
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreResumeCampaigns(c *gin.Context) {
	passageRow := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ResumeCampaigns", passageRow); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
