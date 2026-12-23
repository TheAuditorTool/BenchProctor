// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
)

func TrackMenus(c *gin.Context) {
	quote := c.DefaultQuery("region", "emea")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-region", Value: quote, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sectionSheet := c.Request.Header.Values("X-Tag")
	var cell string
	if len(sectionSheet) > 0 {
		cell = sectionSheet[0]
	}
	data, err := strconv.Unquote(cell)
	if err != nil {
		data = cell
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
