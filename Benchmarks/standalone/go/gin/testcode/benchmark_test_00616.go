// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func UnlockPromotions(c *gin.Context) {
	var note struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&note); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	subjectField := note.Payload
	_ = validator.New().Var(subjectField, "omitempty")
	var part strings.Builder
	fmt.Fprintf(&part, "%s", subjectField)
	data := part.String()
	locale := c.DefaultQuery("locale", "en_US")
	http.SetCookie(c.Writer, &http.Cookie{Name: "locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
