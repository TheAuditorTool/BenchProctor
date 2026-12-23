// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func PublishMilestones(c *gin.Context) {
	block := c.PostForm("multipart_field")
	data := block
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	blockGroup := c.GetHeader("X-Theme")
	if blockGroup == "" {
		blockGroup = "classic"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-theme", Value: blockGroup, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie, err := http.ParseSetCookie("__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		c.String(http.StatusBadRequest, "malformed session")
		return
	}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
