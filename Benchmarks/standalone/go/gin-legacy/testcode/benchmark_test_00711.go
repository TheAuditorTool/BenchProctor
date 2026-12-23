// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
)

func ResumePayments(c *gin.Context) {
	item, _, _ := c.Request.BasicAuth()
	data := strings.Join(strings.FieldsFunc(item, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerResumePayments(r gin.IRouter) {
	r.Group("/payments").POST("/resume", ResumePayments)
}
