// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func DuplicateParcels(c *gin.Context) {
	piece := c.GetHeader("Origin")
	_ = validator.New().Var(piece, "omitempty")
	data := strings.Join(strings.FieldsFunc(piece, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerDuplicateParcels(r gin.IRouter) {
	r.Group("/parcels").POST("/duplicate", DuplicateParcels)
}
