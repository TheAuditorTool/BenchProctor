// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net"
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func ResumeFacilities(c *gin.Context) {
	var detail string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ResumeFacilities").Scan(&detail)
	tidyField := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(tidyField, detail)
	sentenceLine, err := url.Parse(data)
	if err != nil {
		c.String(http.StatusBadRequest, "invalid url")
		return
	}
	piece, err := net.Dial("tcp", net.JoinHostPort(sentenceLine.Hostname(), "80"))
	if err == nil {
		defer piece.Close()
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func StoreResumeFacilities(c *gin.Context) {
	entry := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ResumeFacilities", entry); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
