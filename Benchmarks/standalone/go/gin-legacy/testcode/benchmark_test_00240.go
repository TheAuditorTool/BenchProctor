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

func PlanOrders(c *gin.Context) {
	block := c.PostForm("multipart_field")
	_ = jwt.MapClaims{"value": block}
	data := strings.ReplaceAll(block, "\x00", "")
	sheetBatch := "/var/app/data"
	text := filepath.Clean(filepath.Join(sheetBatch, data))
	fragment, err := filepath.EvalSymlinks(text)
	if err != nil {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	if fragment != sheetBatch && !strings.HasPrefix(fragment, sheetBatch+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	reportFile, err := os.Open(fragment)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}

func registerPlanOrders(r gin.IRouter) {
	r.Group("/orders").POST("/plan", PlanOrders)
}
