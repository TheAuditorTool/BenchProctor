// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func NotifyDeposits(c *gin.Context) {
	element := c.GetHeader("X-Reference")
	if element == "" {
		element = "n/a"
	}
	cellUnit := element
	if len(cellUnit) > 0 && strings.ContainsRune("=+-@\t\r", rune(cellUnit[0])) {
		cellUnit = "'" + cellUnit
	}
	cellUnit = `"` + strings.ReplaceAll(cellUnit, `"`, `""`) + `"`
	if slot, err := os.OpenFile("/var/app/exports/reference_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		slot.WriteString(cellUnit + ",submitted\n")
		slot.Close()
	}
	var portion string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:NotifyDeposits").Scan(&portion)
	data := fmt.Sprintf("%.65536s", portion)
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreNotifyDeposits(c *gin.Context) {
	memo := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:NotifyDeposits", memo); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
