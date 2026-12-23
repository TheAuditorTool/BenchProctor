// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func CloseLoans(c *gin.Context) {
	channel := c.DefaultQuery("channel", "retail")
	http.SetCookie(c.Writer, &http.Cookie{Name: "channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	detail := c.Request.Header.Values("X-Tag")
	var outlineTile string
	if len(detail) > 0 {
		outlineTile = detail[0]
	}
	data := strings.TrimFunc(outlineTile, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
