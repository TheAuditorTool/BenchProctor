// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type ArchiveRefundsHandler struct{}

func (ArchiveRefundsHandler) handle(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		c.Header("X-Contract-Name", contractLabel)
	}
	tile := c.GetHeader("X-Custom-Header")
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", tile).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
