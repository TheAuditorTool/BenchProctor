// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func DetailSeasons(c *gin.Context) {
	var block struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&block); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pieceItem := block.Payload
	_ = validator.New().Var(pieceItem, "omitempty")
	var part strings.Builder
	fmt.Fprintf(&part, "%s", pieceItem)
	data := part.String()
	locale := c.DefaultQuery("locale", "en_US")
	http.SetCookie(c.Writer, &http.Cookie{Name: "locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "__Secure-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
