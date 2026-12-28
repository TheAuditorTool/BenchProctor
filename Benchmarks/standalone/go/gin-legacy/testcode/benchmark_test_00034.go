// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PrioritizeContracts(c *gin.Context) {
	element := c.DefaultQuery("view", "summary")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-view", Value: element, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	stripPart := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(stripPart, "omitempty")
	data, _ := strings.CutPrefix(stripPart, "\ufeff")
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
