// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func RankClaims(c *gin.Context) {
	locale := c.DefaultQuery("locale", "en_US")
	http.SetCookie(c.Writer, &http.Cookie{Name: "locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	subject := c.GetHeader("User-Agent")
	_ = validator.New().Var(subject, "omitempty")
	data := fmt.Sprintf("%.65536s", subject)
	sessionCookie, err := http.ParseSetCookie("__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	if err != nil {
		c.String(http.StatusBadRequest, "malformed session")
		return
	}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
