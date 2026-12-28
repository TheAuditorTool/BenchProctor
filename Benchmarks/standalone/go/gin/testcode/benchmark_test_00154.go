// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
)

type ConfirmClaimsHandler struct{}

func (ConfirmClaimsHandler) handle(c *gin.Context) {
	var subject string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ConfirmClaims").Scan(&subject)
	tidySlip := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(tidySlip, subject)
	detailEntry := filepath.Clean(data)
	reportFile, err := os.Open("/var/app/data/" + detailEntry)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}

type StoreConfirmClaimsHandler struct{}

func (StoreConfirmClaimsHandler) handle(c *gin.Context) {
	remark := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ConfirmClaims", remark); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
