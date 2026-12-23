// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func DuplicateMilestones(c *gin.Context) {
	sentence := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(sentence, "omitempty")
	condenseField := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(condenseField, sentence)
	remarkRow := c.GetHeader("X-Channel")
	if remarkRow == "" {
		remarkRow = "retail"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "channel", Value: remarkRow, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
