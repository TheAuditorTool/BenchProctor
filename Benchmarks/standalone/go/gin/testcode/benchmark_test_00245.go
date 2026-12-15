// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func SubmitTickets(c *gin.Context) {
	forwardedIP := c.GetHeader("X-Forwarded-For")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", forwardedIP)
	data := relayBuilder.String()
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
