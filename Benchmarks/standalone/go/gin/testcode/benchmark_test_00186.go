// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func UpdateProducts(c *gin.Context) {
	acceptValue := c.GetHeader("Accept")
	data := strings.ReplaceAll(acceptValue, "\x00", "")
	const stagedUpload = "/var/app/incoming/upload.part"
	if err := os.Rename(stagedUpload, "/var/app/data/" + data); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUpdateProducts(r gin.IRouter) {
	r.Group("/products").POST("/update", UpdateProducts)
}
