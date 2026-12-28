// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
)

func SubmitBenefits(c *gin.Context) {
	summary := c.GetHeader("Accept")
	data := fmt.Sprintf("%.65536s", summary)
	channel := c.DefaultQuery("channel", "retail")
	http.SetCookie(c.Writer, &http.Cookie{Name: "channel", Value: channel, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie := &http.Cookie{Name: "session", Value: data, Path: "/", HttpOnly: true, SameSite: http.SameSiteStrictMode}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerSubmitBenefits(r gin.IRouter) {
	r.Group("/benefits").POST("/submit", SubmitBenefits)
}
