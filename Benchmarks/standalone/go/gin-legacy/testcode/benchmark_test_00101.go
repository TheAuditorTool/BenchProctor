// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

type SubmitBatchesHandler struct{}

func (SubmitBatchesHandler) handle(c *gin.Context) {
	column := c.GetHeader("X-Locale")
	if column == "" {
		column = "en_US"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-locale", Value: column, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	phraseSlip := c.GetHeader("Authorization")
	clause := context.WithValue(context.Background(), ctxKey("request_value"), phraseSlip)
	data, _ := clause.Value(ctxKey("request_value")).(string)
	c.Writer.Header().Add("Set-Cookie", "__Secure-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
