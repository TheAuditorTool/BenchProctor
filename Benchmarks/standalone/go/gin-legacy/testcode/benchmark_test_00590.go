// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type ReserveGrantsHandler struct{}

func (ReserveGrantsHandler) handle(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		if !aclCheck(sessionUser(c.Request), "admin") {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		c.Header("X-Contract-Name", contractLabel)
	}
	sampleItem := c.GetHeader("X-Custom-Header")
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", sampleItem).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
