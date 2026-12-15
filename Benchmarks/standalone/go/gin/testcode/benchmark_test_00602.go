// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CancelTransfers(c *gin.Context) {
	originValue := c.GetHeader("Origin")
	_ = validator.New().Var(originValue, "omitempty")
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(originValue) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerCancelTransfers(r gin.IRouter) {
	r.Group("/transfers").POST("/cancel", CancelTransfers)
}
