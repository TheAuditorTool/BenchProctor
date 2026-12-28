// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ActivateProducts(c *gin.Context) {
	tile := c.GetHeader("Origin")
	_ = validator.New().Var(tile, "omitempty")
	var data string
	if len(tile) > 0 {
		data = tile
	} else {
		data = "default"
	}
	snapshotBatch := filepath.Clean(data)
	reportFile, err := os.Open("/var/app/data/" + snapshotBatch)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
