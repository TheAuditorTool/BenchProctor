// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RestoreTours(c *gin.Context) {
	block := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(block)
	var data string
	if len(block) > 0 {
		data = block
	} else {
		data = "default"
	}
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRestoreTours(r gin.IRouter) {
	r.Group("/tours").POST("/restore", RestoreTours)
}
