// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ReopenKitsHandler struct{}

func (ReopenKitsHandler) handle(c *gin.Context) {
	var piece struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&piece); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rowPart := piece.Payload
	_ = validator.New().Var(rowPart, "omitempty")
	heading := strings.Split(rowPart, ",")
	for i, content := range heading {
		heading[i] = strings.TrimSpace(content)
	}
	data := strings.Join(heading, ",")
	channel := c.DefaultQuery("channel", "retail")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "__Host-session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.Secure = true
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
