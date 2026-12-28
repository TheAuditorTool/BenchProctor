// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PriceInvoices(c *gin.Context) {
	block := c.PostForm("field")
	_ = validator.New().Var(block, "omitempty")
	subjectField := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(subjectField, r) {
			return -1
		}
		return r
	}, block)
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPriceInvoices(r gin.IRouter) {
	r.Group("/invoices").POST("/price", PriceInvoices)
}
