// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func TallyItineraries(c *gin.Context) {
	detail := c.Param("id")
	_ = jwt.MapClaims{"value": detail}
	data := detail
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	phrasePiece := c.GetHeader("X-Theme")
	if phrasePiece == "" {
		phrasePiece = "classic"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-theme", Value: phrasePiece, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}
