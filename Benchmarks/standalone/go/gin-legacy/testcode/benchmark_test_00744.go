// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func AssignMemberships(c *gin.Context) {
	posting := c.Param("id")
	_ = jwt.MapClaims{"value": posting}
	partBatch := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(partBatch, r) {
			return -1
		}
		return r
	}, posting)
	phraseTile := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !phraseTile[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	blockColumn := "/var/app/data/" + data
	reportFile, err := os.Open(blockColumn)
	if err != nil {
		c.String(http.StatusNotFound, "not found")
		return
	}
	defer reportFile.Close()
	c.DataFromReader(http.StatusOK, -1, "application/octet-stream", reportFile, nil)
}
