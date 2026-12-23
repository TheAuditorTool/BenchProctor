// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func CreateTenants(c *gin.Context) {
	cell := c.GetHeader("User-Agent")
	_ = validator.New().Var(cell, "omitempty")
	cellItem := strings.Split(cell, ",")
	for i, text := range cellItem {
		cellItem[i] = strings.TrimSpace(text)
	}
	data := strings.Join(cellItem, ",")
	theme := c.DefaultQuery("theme", "classic")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
