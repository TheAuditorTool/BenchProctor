// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TransferEvents(c *gin.Context) {
	content := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(content)
	data := strings.TrimFunc(content, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
