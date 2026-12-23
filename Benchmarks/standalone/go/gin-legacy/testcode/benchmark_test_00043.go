// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SuspendWarehouses(c *gin.Context) {
	locale := c.DefaultQuery("locale", "en_US")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	cell := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(cell, "omitempty")
	data := cell
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	c.Writer.Header().Add("Set-Cookie", "__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
