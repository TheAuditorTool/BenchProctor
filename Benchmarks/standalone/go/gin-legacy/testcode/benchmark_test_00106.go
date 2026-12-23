// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type LockCouponsHandler struct{}

func (LockCouponsHandler) handle(c *gin.Context) {
	text := c.GetHeader("User-Agent")
	_ = validator.New().Var(text, "omitempty")
	postingPanel := strings.Split(text, ",")
	for i, segment := range postingPanel {
		postingPanel[i] = strings.TrimSpace(segment)
	}
	data := strings.Join(postingPanel, ",")
	theme := c.DefaultQuery("theme", "classic")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-theme", Value: theme, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
