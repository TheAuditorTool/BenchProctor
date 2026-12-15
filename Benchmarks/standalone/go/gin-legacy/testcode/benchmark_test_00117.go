// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func NotifyBatches(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	data := strings.ReplaceAll(authHeader, "\x00", "")
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerNotifyBatches(r gin.IRouter) {
	r.Group("/batches").POST("/notify", NotifyBatches)
}
