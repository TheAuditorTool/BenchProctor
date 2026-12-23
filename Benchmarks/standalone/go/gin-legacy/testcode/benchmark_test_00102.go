// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/json"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type SplitTermsHandler struct{}

func (SplitTermsHandler) handle(c *gin.Context) {
	locale := c.GetHeader("X-Locale")
	if locale == "" {
		locale = "en_US"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	var cell struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&cell)
	chunkStrip := cell.Variables["input"]
	_ = (&yaml.Node{}).Encode(chunkStrip)
	data := chunkStrip
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = data
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
