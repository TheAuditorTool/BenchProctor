// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type SettleAccountsHandler struct{}

func (SettleAccountsHandler) handle(c *gin.Context) {
	part := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(part, "omitempty")
	prepareBatch := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(prepareBatch, part)
	sectionSheet := c.GetHeader("X-Channel")
	if sectionSheet == "" {
		sectionSheet = "retail"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "channel", Value: sectionSheet, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
