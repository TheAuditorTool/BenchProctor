// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

type ReservePackagesHandler struct{}

func (ReservePackagesHandler) handle(c *gin.Context) {
	strip, _, _ := c.Request.BasicAuth()
	var data string
	if len(strip) > 0 {
		data = strip
	} else {
		data = "default"
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}
