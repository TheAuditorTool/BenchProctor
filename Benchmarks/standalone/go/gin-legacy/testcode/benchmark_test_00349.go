// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"io/ioutil"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func UpdatePatients(c *gin.Context) {
	part := c.GetHeader("X-Template")
	if part == "" {
		part = "readme.md"
	}
	sheetBlock := "/var/app/data"
	paragraph := filepath.Clean(filepath.Join(sheetBlock, part))
	if paragraph != sheetBlock && !strings.HasPrefix(paragraph, sheetBlock+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if sheet, err := os.Stat(paragraph); err == nil {
		c.Header("X-Template-Size", strconv.FormatInt(sheet.Size(), 10))
	}
	strip := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": strip}
	listingBatch := context.WithValue(context.Background(), ctxKey("request_value"), strip)
	data, _ := listingBatch.Value(ctxKey("request_value")).(string)
	tile := "/var/app/data"
	posting := filepath.Clean(filepath.Join(tile, data))
	postingEntry, err := filepath.EvalSymlinks(posting)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if postingEntry != tile && !strings.HasPrefix(postingEntry, tile+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	content, err := ioutil.ReadFile(postingEntry)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	c.Data(200, "text/plain", content)
}
