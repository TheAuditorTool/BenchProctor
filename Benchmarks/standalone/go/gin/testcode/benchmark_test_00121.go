// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"
	"net/url"
	"strings"

	"github.com/gin-gonic/gin"
)

func ShowLocations(c *gin.Context) {
	detail := c.PostForm("multipart_field")
	data := detail
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	sectionLot := c.GetHeader("X-Theme")
	if sectionLot == "" {
		sectionLot = "classic"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-theme", Value: sectionLot, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	sessionCookie, err := http.ParseSetCookie("session=" + url.QueryEscape(data) + "; Path=/; HttpOnly; SameSite=Strict")
	if err != nil {
		c.String(http.StatusBadRequest, "malformed session")
		return
	}
	c.Writer.Header().Add("Set-Cookie", sessionCookie.String())
	c.JSON(200, gin.H{"code": "OK"})
}

func registerShowLocations(r gin.IRouter) {
	r.Group("/locations").POST("/show", ShowLocations)
}
