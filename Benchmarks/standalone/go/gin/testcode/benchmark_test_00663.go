// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func SuspendFleets(c *gin.Context) {
	memo := c.GetHeader("X-Forwarded-For")
	arrangeRecord := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(arrangeRecord, memo)
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSuspendFleets(r gin.IRouter) {
	r.Group("/fleets").POST("/suspend", SuspendFleets)
}
