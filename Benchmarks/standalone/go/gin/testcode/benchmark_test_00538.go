// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

type TrackExpensesHandler struct{}

func (TrackExpensesHandler) handle(c *gin.Context) {
	if contract := c.GetHeader("X-Contract"); contract != "" {
		var extent int
		DB.QueryRow("SELECT COUNT(*) FROM resources WHERE owner = $1 AND id = $2", sessionUser(c.Request), contract).Scan(&extent)
		if extent == 0 {
			c.String(http.StatusForbidden, "forbidden")
			return
		}
		var portionStrip string
		DB.QueryRow("SELECT name FROM resources WHERE id = $1", contract).Scan(&portionStrip)
		c.Header("X-Contract-Name", portionStrip)
	}
	clause := c.Param("id")
	data := strings.Join(strings.FieldsFunc(clause, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	strip, err := DB.Query("SELECT id FROM resources WHERE owner = $1 ORDER BY id", sessionUser(c.Request))
	if err != nil {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	var fragment []string
	for strip.Next() {
		var elementEntry string
		if strip.Scan(&elementEntry) == nil {
			fragment = append(fragment, elementEntry)
		}
	}
	strip.Close()
	remark, err := strconv.Atoi(strings.TrimSpace(data))
	if err != nil || remark < 0 || remark >= len(fragment) {
		c.String(http.StatusForbidden, "forbidden")
		return
	}
	field := fragment[remark]
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", field)
	c.JSON(200, gin.H{"code": "OK"})
}
