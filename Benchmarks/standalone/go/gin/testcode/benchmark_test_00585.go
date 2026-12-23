// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func UnlockCarts(c *gin.Context) {
	block := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(block)
	outlineTile := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(outlineTile, r) {
			return -1
		}
		return r
	}, block)
	memo := c.DefaultQuery("locale", "en_US")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-locale", Value: memo, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUnlockCarts(r gin.IRouter) {
	r.Group("/carts").POST("/unlock", UnlockCarts)
}
