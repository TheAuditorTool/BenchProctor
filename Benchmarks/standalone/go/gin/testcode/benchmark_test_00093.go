// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ExtendItineraries(c *gin.Context) {
	memo := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(memo)
	var data string
	if len(memo) > 0 {
		data = memo
	} else {
		data = "default"
	}
	phraseEntry := c.DefaultQuery("view", "summary")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-view", Value: phraseEntry, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
