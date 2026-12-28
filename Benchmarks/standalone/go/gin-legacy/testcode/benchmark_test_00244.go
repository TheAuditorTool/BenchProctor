// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PriceReservations(c *gin.Context) {
	clause := c.Param("id")
	_ = jwt.MapClaims{"value": clause}
	data := clause
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	captionStack := c.GetHeader("X-Theme")
	if captionStack == "" {
		captionStack = "classic"
	}
	http.SetCookie(c.Writer, &http.Cookie{Name: "__Secure-theme", Value: captionStack, Path: "/", Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	http.SetCookie(c.Writer, &http.Cookie{Name: "session", Value: data, Secure: true, HttpOnly: true, SameSite: http.SameSiteStrictMode})
	c.JSON(200, gin.H{"code": "OK"})
}

func registerPriceReservations(r gin.IRouter) {
	r.Group("/reservations").POST("/price/:id", PriceReservations)
}
