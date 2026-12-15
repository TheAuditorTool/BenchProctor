// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func SubmitPledges(c *gin.Context) {
	pathValue := c.Param("id")
	data := pathValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
