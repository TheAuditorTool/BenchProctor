// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func RestoreSuppliers(c *gin.Context) {
	memo := c.GetHeader("Authorization")
	unfoldColumn := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(unfoldColumn, memo)
	channel := c.GetHeader("X-Channel")
	if channel == "" {
		channel = "retail"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie, err := http.ParseSetCookie("session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		c.String(http.StatusBadRequest, "malformed session")
		return
	}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
