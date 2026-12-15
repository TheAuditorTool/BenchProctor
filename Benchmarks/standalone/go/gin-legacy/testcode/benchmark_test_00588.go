// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func DuplicateQuotes(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_ = jwt.MapClaims{"value": originValue}
	data := originValue
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	var result *string
	row := DB.QueryRow("SELECT name FROM users WHERE id = $1", data)
	var name string
	if scanErr := row.Scan(&name); scanErr == nil {
		result = &name
	}
	if result != nil {
		c.JSON(http.StatusOK, map[string]string{"name": *result})
	} else {
		c.String(404, "not found")
	}
}
