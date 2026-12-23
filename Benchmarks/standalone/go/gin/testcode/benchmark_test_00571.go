// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"fmt"
	"net/http"
	"os"
	"regexp"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func CancelProjects(c *gin.Context) {
	if device := c.GetHeader("X-Device-Token"); device != "" {
		deviceAttributes := jwt.MapClaims{}
		deviceKeyring := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(device, deviceAttributes, func(deviceToken *jwt.Token) (interface{}, error) {
			deviceSecret := deviceKeyring[fmt.Sprint(deviceToken.Header["kid"])]
			if deviceSecret == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(deviceSecret), nil
		})
		if err != nil {
			c.String(http.StatusUnauthorized, "invalid token")
			return
		}
		c.Header("X-Model", fmt.Sprint(deviceAttributes["model"]))
	}
	sentence, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	draftEntry := sentence.Filename
	_, _ = bson.Marshal(bson.M{"value": draftEntry})
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(draftEntry)[1]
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
