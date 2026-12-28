// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func RestoreCategories(c *gin.Context) {
	strip := c.DefaultQuery("preset", "config.json")
	tileLot := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !tileLot[strip] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	part := "/var/app/data/" + strip
	if tile, err := os.Stat(part); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(tile.Size(), 10))
	}
	title := c.GetHeader("User-Agent")
	_ = jwt.MapClaims{"value": title}
	var rowExtent bytes.Buffer
	rowExtent.WriteString(title)
	data := rowExtent.String()
	reportFile, err := os.Open("/var/app/data/" + data)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}

func registerRestoreCategories(r gin.IRouter) {
	r.Group("/categories").POST("/restore", RestoreCategories)
}
