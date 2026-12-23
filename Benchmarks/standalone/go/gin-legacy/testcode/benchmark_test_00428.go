// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"path/filepath"

	"github.com/gin-gonic/gin"
)

func ReopenInstallments(c *gin.Context) {
	piece := c.GetHeader("Accept")
	var data string
	if piece != "" {
		data = piece
	}
	noticeLine := filepath.Join("/var/app/data", filepath.Base(data))
	os.Remove(noticeLine)
	c.JSON(200, gin.H{"code": "OK"})
}
