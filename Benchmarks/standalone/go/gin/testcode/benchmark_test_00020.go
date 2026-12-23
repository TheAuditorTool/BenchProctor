// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func CloseRosters(c *gin.Context) {
	heading := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(heading)
	var data string
	if len(heading) > 0 {
		data = heading
	} else {
		data = "default"
	}
	excerptBatch := c.DefaultQuery("view", "summary")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Host-view", Value: excerptBatch, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}
