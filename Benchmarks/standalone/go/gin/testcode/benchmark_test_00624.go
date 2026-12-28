// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"io"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
)

func ArchivePayments(c *gin.Context) {
	remark, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	excerptPanel := string(remark)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(excerptPanel)[1]
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
