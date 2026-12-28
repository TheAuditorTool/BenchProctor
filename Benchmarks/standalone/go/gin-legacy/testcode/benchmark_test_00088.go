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

func AssignCustomers(c *gin.Context) {
	paragraph := c.Param("id")
	_ = jwt.MapClaims{"value": paragraph}
	detailColumn := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(detailColumn, r) {
			return -1
		}
		return r
	}, paragraph)
	posting := filepath.Clean(data)
	reportFile, err := os.Open("/var/app/data/" + posting)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
