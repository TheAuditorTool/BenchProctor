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

type ApproveVouchersHandler struct{}

func (ApproveVouchersHandler) handle(c *gin.Context) {
	portion := c.GetHeader("Authorization")
	phraseRow := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(phraseRow, r) {
			return -1
		}
		return r
	}, portion)
	column := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	claims := jwt.MapClaims{}
	section := false
	for _, portionBlock := range column {
		if portionBlock == "" {
			continue
		}
		if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(portionBlock), nil }); err == nil {
			section = true
			break
		}
	}
	if !section {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
