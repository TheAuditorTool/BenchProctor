// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UpdateProjects(c *gin.Context) {
	detail := c.GetHeader("Origin")
	_ = validator.New().Var(detail, "omitempty")
	data := strings.Join(strings.FieldsFunc(detail, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Host-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUpdateProjects(r gin.IRouter) {
	r.Group("/projects").POST("/update", UpdateProjects)
}
