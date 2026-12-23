// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type NotifyProgramsHandler struct{}

func (NotifyProgramsHandler) handle(c *gin.Context) {
	locale := c.GetHeader("X-Locale")
	if locale == "" {
		locale = "en_US"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	var quote struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&quote)
	slotExtent := quote.Variables["input"]
	_ = (&yaml.Node{}).Encode(slotExtent)
	data := slotExtent
	if len(data) > 1048576 {
		data = data[:1048576]
	}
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
