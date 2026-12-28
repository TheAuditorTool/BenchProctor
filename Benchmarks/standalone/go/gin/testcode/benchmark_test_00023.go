// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
)

func BatchTerms(c *gin.Context) {
	cell, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	portionSheet := string(cell)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(portionSheet)[1]
	partRecord := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !partRecord[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	cardBlock := "/var/app/data/" + data
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, cardBlock); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerBatchTerms(r gin.IRouter) {
	r.Group("/terms").POST("/batch", BatchTerms)
}
