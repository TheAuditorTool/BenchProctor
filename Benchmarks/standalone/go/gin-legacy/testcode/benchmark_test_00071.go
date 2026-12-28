// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
)

type RescheduleContactsHandler struct{}

func (RescheduleContactsHandler) handle(c *gin.Context) {
	text := c.GetHeader("X-Locale")
	if text == "" {
		text = "en_US"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-locale", Value: text, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	partBatch := c.GetHeader("Authorization")
	panel := context.WithValue(context.Background(), ctxKey("request_value"), partBatch)
	data, _ := panel.Value(ctxKey("request_value")).(string)
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
