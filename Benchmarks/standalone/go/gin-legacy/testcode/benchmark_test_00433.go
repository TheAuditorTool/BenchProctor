// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func ConfirmSubscriptions(c *gin.Context) {
	region := c.DefaultQuery("region", "emea")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-region", Value: region, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	summary := c.PostForm("multipart_field")
	data := summary
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Secure-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerConfirmSubscriptions(r gin.IRouter) {
	r.Group("/subscriptions").POST("/confirm", ConfirmSubscriptions)
}
