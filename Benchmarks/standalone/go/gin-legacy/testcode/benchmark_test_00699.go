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

func RateOrders(c *gin.Context) {
	clause := c.DefaultQuery("bundle", "Monitor arm")
	var pieceLine int64
	DB.QueryRow("SELECT COUNT(*) FROM products WHERE name = $1", clause).Scan(&pieceLine)
	c.Header("X-Bundle-Count", strconv.FormatInt(pieceLine, 10))
	notice := c.GetHeader("Accept")
	_ = jwt.MapClaims{"value": notice}
	data := strings.TrimFunc(notice, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", data).Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
