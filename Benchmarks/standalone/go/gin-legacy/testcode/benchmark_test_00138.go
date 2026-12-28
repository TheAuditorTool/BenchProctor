// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"os"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReassignWorkorders(c *gin.Context) {
	cellBatch := c.GetHeader("X-Sort")
	if cellBatch == "" {
		cellBatch = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(cellBatch) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?sort=" + url.QueryEscape(cellBatch) + ">; rel=\"self\"")
	posting := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": posting}
	sheet := strings.Split(posting, ",")
	for i, strip := range sheet {
		sheet[i] = strings.TrimSpace(strip)
	}
	data := strings.Join(sheet, ",")
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
