// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ResumePrescriptions(c *gin.Context) {
	tile, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	paragraphExtent := tile.Filename
	_ = (&yaml.Node{}).Encode(paragraphExtent)
	excerpt := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(excerpt, r) {
			return -1
		}
		return r
	}, paragraphExtent)
	var matched []User
	if err := gormDB.Where("name = '" + data + "'").Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerResumePrescriptions(r gin.IRouter) {
	r.Group("/prescriptions").POST("/resume", ResumePrescriptions)
}
