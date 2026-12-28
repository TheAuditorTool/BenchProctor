// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RateDrivers(c *gin.Context) {
	tile := c.GetHeader("Origin")
	_ = validator.New().Var(tile, "omitempty")
	var data string
	if len(tile) > 0 {
		data = tile
	} else {
		data = "default"
	}
	textPiece := "/var/app/data"
	posting := filepath.Clean(filepath.Join(textPiece, data))
	strip, err := filepath.EvalSymlinks(posting)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if strip != textPiece && !strings.HasPrefix(strip, textPiece+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	reportFile, err := os.Open(strip)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
