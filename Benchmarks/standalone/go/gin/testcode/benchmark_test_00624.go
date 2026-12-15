// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func RestoreClaims(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(acceptValue)
	data := draftBuf.String()
	allowed := map[string]bool{"config.json": true, "index.html": true, "readme.md": true}
	if !allowed[data] {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	checkedPath := "/var/app/data/" + data
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, checkedPath); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRestoreClaims(r gin.IRouter) {
	r.Group("/claims").POST("/restore", RestoreClaims)
}
