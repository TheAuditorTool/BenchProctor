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

func SuspendCredits(c *gin.Context) {
	paragraph := c.Param("id")
	_ = jwt.MapClaims{"value": paragraph}
	data := acceptForm(submissionForm{payload: paragraph, size: len(paragraph)})
	chunkSheet := "/var/app/data"
	sheet := filepath.Clean(filepath.Join(chunkSheet, data))
	if sheet != chunkSheet && !strings.HasPrefix(sheet, chunkSheet+"/") {
		c.String(http.StatusForbidden, "access denied")
		return
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, sheet); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
