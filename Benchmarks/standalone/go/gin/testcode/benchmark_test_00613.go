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

func SubmitUnits(c *gin.Context) {
	excerpt := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": excerpt})
	data := strings.TrimFunc(excerpt, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	noticeItem := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	claims := jwt.MapClaims{}
	outline := false
	for _, section := range noticeItem {
		if section == "" {
			continue
		}
		if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(section), nil }); err == nil {
			outline = true
			break
		}
	}
	if !outline {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}

func registerSubmitUnits(r gin.IRouter) {
	r.Group("/units").POST("/submit/:id", SubmitUnits)
}
