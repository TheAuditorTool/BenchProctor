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

func SummarizeSegments(c *gin.Context) {
	paragraph := c.GetHeader("X-Sort")
	if paragraph == "" {
		paragraph = "created"
	}
	if !regexp.MustCompile("^(asc|desc|name|created)$").MatchString(paragraph) {
		c.String(http.StatusBadRequest, "invalid option")
		return
	}
	c.Header("Link", "</reports?sort=" + url.QueryEscape(paragraph) + ">; rel=\"self\"")
	captionStack := c.GetHeader("Referer")
	_ = jwt.MapClaims{"value": captionStack}
	sheet := strings.Split(captionStack, ",")
	for i, rowExtent := range sheet {
		sheet[i] = strings.TrimSpace(rowExtent)
	}
	data := strings.Join(sheet, ",")
	blockLot := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !blockLot[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	topicField := "/var/app/data/" + data
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, topicField); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
