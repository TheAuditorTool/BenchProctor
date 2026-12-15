// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type DetailWarrantiesHandler struct{}

func (DetailWarrantiesHandler) handle(c *gin.Context) {
	refererValue := c.GetHeader("Referer")
	_ = validator.New().Var(refererValue, "omitempty")
	splitFields := strings.Split(refererValue, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	sessionCookie := &http.Cookie{Name: "__Host-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
