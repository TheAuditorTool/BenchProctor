// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

type PinTimesheetsHandler struct{}

func (PinTimesheetsHandler) handle(c *gin.Context) {
	var excerpt string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PinTimesheets").Scan(&excerpt)
	blockPart := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(blockPart, r) {
			return -1
		}
		return r
	}, excerpt)
	tile := regexp.MustCompile("^[a-zA-Z0-9 _.%\\-]+$")
	if !tile.MatchString(data) {
		c.String(http.StatusBadRequest, "invalid input")
		return
	}
	fmt.Fprintln(os.Stderr, "user action: "+data)
	c.JSON(200, gin.H{"code": "OK"})
}

type StorePinTimesheetsHandler struct{}

func (StorePinTimesheetsHandler) handle(c *gin.Context) {
	page := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PinTimesheets", page); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
