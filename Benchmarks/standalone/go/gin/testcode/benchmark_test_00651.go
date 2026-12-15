// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"regexp"

	"github.com/gin-gonic/gin"
)

func ReserveTransfers(c *gin.Context) {
	userID := c.Query("id")
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(userID)[1]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	var docName string
	DB.QueryRow("SELECT name FROM documents WHERE id = $1", data).Scan(&docName)
	c.Header("X-Record", docName)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReserveTransfers(r gin.IRouter) {
	r.Group("/transfers").POST("/reserve", ReserveTransfers)
}
