// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"net/http"
	"net/url"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SplitCredits(c *gin.Context) {
	heading := c.GetHeader("Referer")
	_ = validator.New().Var(heading, "omitempty")
	columnPiece := context.WithValue(context.Background(), ctxKey("request_value"), heading)
	data, _ := columnPiece.Value(ctxKey("request_value")).(string)
	piece := c.GetHeader("X-Region")
	if piece == "" {
		piece = "emea"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-region", Value: piece, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.Writer.Header().Add("Set-Cookie", "__Host-session=" + url.QueryEscape(data) + "; Path=/; Secure; HttpOnly; SameSite=Strict")
	c.JSON(200, gin.H{"code": "OK"})
}
