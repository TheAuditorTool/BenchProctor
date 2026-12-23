// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReopenRosters(c *gin.Context) {
	draft := c.DefaultQuery("bundle", "Monitor arm")
	var pageGroup int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", draft).Scan(&pageGroup)
	c.Header("X-Bundle-Count", strconv.FormatInt(pageGroup, 10))
	block := c.GetHeader("Accept")
	_ = jwt.MapClaims{"value": block}
	data := strings.TrimFunc(block, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerReopenRosters(r gin.IRouter) {
	r.Group("/rosters").POST("/reopen", ReopenRosters)
}
