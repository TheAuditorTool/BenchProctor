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

func RankPickups(c *gin.Context) {
	passage := c.Query("id")
	data := passage
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	partRecord := c.DefaultQuery("preset", "config.json")
	column := "/var/app/data"
	heading := filepath.Clean(filepath.Join(column, partRecord))
	if heading != column && !strings.HasPrefix(heading, column+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if portionField, err := os.Stat(heading); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(portionField.Size(), 10))
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRankPickups(r gin.IRouter) {
	r.Group("/pickups").POST("/rank", RankPickups)
}
