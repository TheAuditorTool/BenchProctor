// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RateWarehouses(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(headerValue, "omitempty")
	data := strings.TrimFunc(headerValue, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var matchedID int
	var matchedName string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&matchedID, &matchedName); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
