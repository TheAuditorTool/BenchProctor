// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

func ScheduleWorkorders(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ScheduleWorkorders").Scan(&storedValue)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(storedValue)[1]
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(data) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	processed := data
	c.Header("Content-Disposition", `attachment; filename="contacts.csv"`)
	c.Data(200, "text/csv", []byte("name,status\r\n" + processed + ",active\r\n"))
}

func StoreScheduleWorkorders(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ScheduleWorkorders", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
