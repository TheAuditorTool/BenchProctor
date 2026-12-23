// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func DetailUnits(c *gin.Context) {
	row := c.PostForm("multipart_field")
	_ = jwt.MapClaims{"value": row}
	data := strings.ReplaceAll(row, "\x00", "")
	elementColumn := filepath.Clean(data)
	reportFile, err := os.Open("/var/app/data/" + elementColumn)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
