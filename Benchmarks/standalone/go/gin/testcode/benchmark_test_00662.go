// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UnlockInspections(c *gin.Context) {
	part := c.PostForm("field")
	_ = validator.New().Var(part, "omitempty")
	detailCard := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(detailCard, r) {
			return -1
		}
		return r
	}, part)
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUnlockInspections(r gin.IRouter) {
	r.Group("/inspections").POST("/unlock", UnlockInspections)
}
