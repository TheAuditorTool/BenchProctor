// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"os"
	"path/filepath"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func FinalizeDeliveries(c *gin.Context) {
	sheet := c.DefaultQuery("preset", "config.json")
	pageGroup := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !pageGroup[sheet] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	part := "/var/app/data/" + sheet
	if posting, err := os.Stat(part); err == nil {
		c.Header("X-Preset-Size", strconv.FormatInt(posting.Size(), 10))
	}
	titleSlip := c.GetHeader("User-Agent")
	_ = jwt.MapClaims{"value": titleSlip}
	var memoPage bytes.Buffer
	memoPage.WriteString(titleSlip)
	data := memoPage.String()
	summaryCard := filepath.Join("/var/app/data", filepath.Base(data))
	reportFile, err := os.Open(summaryCard)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}

func registerFinalizeDeliveries(r gin.IRouter) {
	r.Group("/deliveries").POST("/finalize", FinalizeDeliveries)
}
