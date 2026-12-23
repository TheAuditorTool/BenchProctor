// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func DetailPickups(c *gin.Context) {
	piece := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(piece)
	textBatch := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(textBatch, r) {
			return -1
		}
		return r
	}, piece)
	slot := c.DefaultQuery("locale", "en_US")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-locale", Value: slot, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerDetailPickups(r gin.IRouter) {
	r.Group("/pickups").POST("/detail", DetailPickups)
}
