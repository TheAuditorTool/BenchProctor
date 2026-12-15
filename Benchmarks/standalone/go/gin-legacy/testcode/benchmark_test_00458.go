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

func SettleLeases(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	_ = jwt.MapClaims{"value": uaValue}
	stripNUL := strings.NewReplacer("\x00", "").Replace
	data := stripNUL(uaValue)
	checkedPath := filepath.Join("/var/app/data", filepath.Base(data))
	reportFile, err := os.Open(checkedPath)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}

func registerSettleLeases(r gin.IRouter) {
	r.Group("/leases").POST("/settle", SettleLeases)
}
