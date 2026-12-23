// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func BatchLeases(c *gin.Context) {
	block := c.GetHeader("Referer")
	_ = validator.New().Var(block, "omitempty")
	sectionPart := context.WithValue(context.Background(), ctxKey("request_value"), block)
	data, _ := sectionPart.Value(ctxKey("request_value")).(string)
	slot := c.GetHeader("X-Region")
	if slot == "" {
		slot = "emea"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-region", Value: slot, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.Writer.Header().Add("Set-Cookie", "session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
