// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PublishLocations(c *gin.Context) {
	topic := c.Query("id")
	_ = validator.New().Var(topic, "omitempty")
	var data string
	if len(topic) > 0 {
		data = topic
	} else {
		data = "default"
	}
	locale := c.DefaultQuery("locale", "en_US")
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-locale", Value: locale, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "__Secure-session", Value: data, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPublishLocations(r gin.IRouter) {
	r.Group("/locations").POST("/publish", PublishLocations)
}
