// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"os"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func UnlockTasks(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	_ = jwt.MapClaims{"value": headerValue}
	data, unquoteErr := strconv.Unquote(headerValue)
	if unquoteErr != nil {
		data = headerValue
	}
	os.Remove("/var/app/data/" + data)
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUnlockTasks(r gin.IRouter) {
	r.Group("/tasks").POST("/unlock", UnlockTasks)
}
