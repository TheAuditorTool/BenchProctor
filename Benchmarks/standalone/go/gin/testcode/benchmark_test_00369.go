// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

type SplitCollectionsHandler struct{}

func (SplitCollectionsHandler) handle(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		var field int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), contract).Scan(&field)
		if field == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var subjectSheet string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&subjectSheet)
		c.Header("X-Contract-Name", subjectSheet)
	}
	strip := c.Param("id")
	data := strings.Join(strings.FieldsFunc(strip, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}
