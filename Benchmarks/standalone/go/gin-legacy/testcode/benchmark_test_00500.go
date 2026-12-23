// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ApproveShifts(c *gin.Context) {
	text := c.DefaultQuery("region", "emea")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-region", Value: text, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sentenceCard := c.GetHeader("Origin")
	_ = validator.New().Var(sentenceCard, "omitempty")
	data := strings.ReplaceAll(sentenceCard, "\x00", "")
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
