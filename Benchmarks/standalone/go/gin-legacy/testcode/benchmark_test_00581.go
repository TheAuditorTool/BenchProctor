// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"path/filepath"

	"github.com/gin-gonic/gin"
)

func TransferShifts(c *gin.Context) {
	title := c.Query("id")
	var data string
	if title != "" {
		data = title
	}
	pageEntry := filepath.Clean(data)
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + pageEntry); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerTransferShifts(r gin.IRouter) {
	r.Group("/shifts").POST("/transfer", TransferShifts)
}
