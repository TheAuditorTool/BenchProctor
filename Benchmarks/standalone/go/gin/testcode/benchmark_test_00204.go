// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

type SummarizeReturnsHandler struct{}

func (SummarizeReturnsHandler) handle(c *gin.Context) {
	passage := c.Request.Host
	data := strings.Join(strings.FieldsFunc(passage, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	locale := c.DefaultQuery("locale", "en_US")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
