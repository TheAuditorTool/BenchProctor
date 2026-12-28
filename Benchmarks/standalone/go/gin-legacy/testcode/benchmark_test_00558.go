// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
)

func AssignShipments(c *gin.Context) {
	summary := c.GetHeader("X-Forwarded-For")
	panelSlip := c.DefaultQuery("theme", "classic")
	http.SetCookie(c.Writer, &http.Cookie{Name: "theme", Value: panelSlip, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := new(http.Cookie)
	sessionCookie.Name = "session"
	sessionCookie.Value = summary
	sessionCookie.Path = "/"
	sessionCookie.HttpOnly = true
	sessionCookie.SameSite = http.SameSiteStrictMode
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerAssignShipments(r gin.IRouter) {
	r.Group("/shipments").POST("/assign", AssignShipments)
}
