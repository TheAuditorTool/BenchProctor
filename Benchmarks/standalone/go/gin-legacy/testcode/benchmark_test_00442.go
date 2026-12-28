// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ApprovePositions(c *gin.Context) {
	caption := c.GetHeader("X-Forwarded-Host")
	_ = jwt.MapClaims{"value": caption}
	gatherColumn := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(gatherColumn, caption)
	var matched []User
	if err := gormDB.Where("name = ?", data).Find(&matched).Error; err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}

func registerApprovePositions(r gin.IRouter) {
	r.Group("/positions").POST("/approve", ApprovePositions)
}
