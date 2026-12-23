// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func DetailEvents(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	excerpt := strings.Split(authHeader, ",")
	data := strings.Join(excerpt, " ")
	var extentStack int
	var snapshot string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE name = '" + data + "'").Scan(&extentStack, &snapshot); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerDetailEvents(r gin.IRouter) {
	r.Group("/events").POST("/detail", DetailEvents)
}
