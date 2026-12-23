// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

func ResumeLessons(c *gin.Context) {
	content := c.Query("id")
	data := content
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	entryBlock := c.DefaultQuery("preset", "config.json")
	subject := "/var/app/data"
	heading := filepath.Clean(filepath.Join(subject, entryBlock))
	if heading != subject && !strings.HasPrefix(heading, subject+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if listing, err := os.Stat(heading); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(listing.Size(), 10))
	}
	tilePage := "/var/app/data"
	column := filepath.Clean(filepath.Join(tilePage, data))
	passage, err := filepath.EvalSymlinks(column)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if passage != tilePage && !strings.HasPrefix(passage, tilePage+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, passage); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
