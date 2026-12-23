// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func TrackBudgets(c *gin.Context) {
	caption, _, _ := c.Request.BasicAuth()
	data := strings.TrimFunc(caption, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	if contract := c.GetHeader("X-Contract"); contract != "" {
		var sampleField int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), contract).Scan(&sampleField)
		if sampleField == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var contractLabel string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&contractLabel)
		c.Header("X-Contract-Name", contractLabel)
	}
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
