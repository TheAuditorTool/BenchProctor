// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func LockExpenses(c *gin.Context) {
	element := c.GetHeader("Origin")
	_ = jwt.MapClaims{"value": element}
	c.Header("Refresh", fmt.Sprintf("0; url=%s", element))
	c.JSON(200, gin.H{"code": "OK"})
}

func registerLockExpenses(r gin.IRouter) {
	r.Group("/expenses").POST("/lock", LockExpenses)
}
