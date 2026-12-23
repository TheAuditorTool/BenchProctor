// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TallyFacilities(c *gin.Context) {
	var heading struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&heading); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cellStrip := heading.Payload
	_ = validator.New().Var(cellStrip, "omitempty")
	block := strings.Split(cellStrip, ",")
	for i, slot := range block {
		block[i] = strings.TrimSpace(slot)
	}
	data := strings.Join(block, ",")
	channel := c.DefaultQuery("channel", "retail")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
