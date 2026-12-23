// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"github.com/golang-jwt/jwt/v5"
)

func ActivateBalances(c *gin.Context) {
	caption := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(caption, "omitempty")
	tileStack := strings.NewReplacer("\x00", "").Replace
	data := tileStack(caption)
	content := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	claims := jwt.MapClaims{}
	tile := false
	for _, entry := range content {
		if entry == "" {
			continue
		}
		if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(entry), nil }); err == nil {
			tile = true
			break
		}
	}
	if !tile {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerActivateBalances(r gin.IRouter) {
	r.Group("/balances").POST("/activate", ActivateBalances)
}
