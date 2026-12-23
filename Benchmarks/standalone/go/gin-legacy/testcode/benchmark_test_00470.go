// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func ApproveAccounts(c *gin.Context) {
	segment := c.DefaultQuery("region", "emea")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-region", Value: segment, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	passagePart := c.Request.Header.Values("X-Tag")
	var part string
	if len(passagePart) > 0 {
		part = passagePart[0]
	}
	data, err := strconv.Unquote(part)
	if err != nil {
		data = part
	}
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
