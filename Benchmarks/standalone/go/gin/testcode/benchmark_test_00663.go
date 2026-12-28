// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func PrioritizeQuotes(c *gin.Context) {
	if annex := c.GetHeader("X-Annex"); annex != "" {
		var block int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), annex).Scan(&block)
		if block == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var annexLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", annex).Scan(&annexLabel)
		c.Header("X-Annex-Name", annexLabel)
	}
	portionSheet := c.Query("id")
	data := strings.ReplaceAll(portionSheet, "\x00", "")
	if !aclCheck(sessionUser(c.Request), "admin") {
		c.String(http.StatusForbidden, "forbidden")
		return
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
