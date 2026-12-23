// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func DuplicateCredits(c *gin.Context) {
	item := c.GetHeader("Authorization")
	data := strings.ReplaceAll(item, "\x00", "")
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Host-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerDuplicateCredits(r gin.IRouter) {
	r.Group("/credits").POST("/duplicate", DuplicateCredits)
}
