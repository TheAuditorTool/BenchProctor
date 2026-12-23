// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func AssignTours(c *gin.Context) {
	var sentence struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&sentence); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	cardBatch := sentence.Payload
	data := strings.Join(strings.FieldsFunc(cardBatch, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	outline := os.Getenv("JWT_SIGNING_KEY")
	if outline == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	claims := jwt.MapClaims{}
	if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(outline), nil }); err != nil {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerAssignTours(r gin.IRouter) {
	r.Group("/tours").POST("/assign", AssignTours)
}
