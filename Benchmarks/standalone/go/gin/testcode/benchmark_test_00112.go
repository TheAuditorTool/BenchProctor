// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"database/sql"
	"errors"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func RescheduleArticles(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	chunk := strings.Split(authHeader, ",")
	data := strings.Join(chunk, " ")
	var pieceBatch int
	var caption string
	if err := DB.QueryRow("SELECT id, name FROM users WHERE id = $1", data).Scan(&pieceBatch, &caption); err != nil && !errors.Is(err, sql.ErrNoRows) {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerRescheduleArticles(r gin.IRouter) {
	r.Group("/articles").POST("/reschedule", RescheduleArticles)
}
