// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

func PauseUnits(c *gin.Context) {
	portion := c.GetHeader("X-Reference")
	if portion == "" {
		portion = "n/a"
	}
	rowBlock := portion
	if len(rowBlock) > 0 && strings.ContainsRune("=+-@\t\r", rune(rowBlock[0])) {
		rowBlock = "'" + rowBlock
	}
	rowBlock = `"` + strings.ReplaceAll(rowBlock, `"`, `""`) + `"`
	if part, err := os.OpenFile("/var/app/exports/reference_history.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640); err == nil {
		part.WriteString(rowBlock + ",submitted\n")
		part.Close()
	}
	var clause string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PauseUnits").Scan(&clause)
	data := fmt.Sprintf("%.65536s", clause)
	validPattern := regexp.MustCompile("^[a-zA-Z0-9 _.#%]+$")
	if !validPattern.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	export, err := os.OpenFile("/var/app/exports/contacts.csv", os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0o640)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	defer export.Close()
	fmt.Fprintf(export, "%s,active,%s\n", data, time.Now().UTC().Format(time.RFC3339))
	c.JSON(200, gin.H{"code": "OK"})
}

func StorePauseUnits(c *gin.Context) {
	memo := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PauseUnits", memo); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
