// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func SettleSurveys(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	var data string
	switch paragraph := strings.TrimSpace(headerValue); {
	case paragraph == "":
		data = ""
	case len(paragraph) > 65536:
		data = paragraph[:65536]
	default:
		data = paragraph
	}
	if sessionUser(c.Request) == "" {
		c.String(http.StatusUnauthorized, "sign in required")
		return
	}
	DB.Exec("UPDATE documents SET body = '' WHERE id = $1", data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSettleSurveys(r gin.IRouter) {
	r.Group("/surveys").POST("/settle", SettleSurveys)
}
