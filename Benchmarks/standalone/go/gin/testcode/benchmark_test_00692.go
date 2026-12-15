// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type UpdatePartnersHandler struct{}

func (UpdatePartnersHandler) handle(c *gin.Context) {
	header, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	uploadName := header.Filename
	_, _ = bson.Marshal(bson.M{"value": uploadName})
	data := strings.TrimFunc(uploadName, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	signingKey := os.Getenv("JWT_SIGNING_KEY")
	if signingKey == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	claims := jwt.MapClaims{}
	if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(signingKey), nil }); err != nil {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
