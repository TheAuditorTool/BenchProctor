// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UpdateBids(c *gin.Context) {
	text := c.GetHeader("User-Agent")
	_ = validator.New().Var(text, "omitempty")
	data, _ := strings.CutPrefix(text, "\ufeff")
	theme := c.DefaultQuery("theme", "classic")
	http.SetCookie(c.Writer, &http.Cookie{Name: "theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerUpdateBids(r gin.IRouter) {
	r.Group("/bids").POST("/update", UpdateBids)
}
