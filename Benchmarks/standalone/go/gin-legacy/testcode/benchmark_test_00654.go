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

func ReserveLeads(c *gin.Context) {
	if device := c.GetHeader("X-Device-Token"); device != "" {
		deviceAttributes := jwt.MapClaims{}
		draftTile := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(device, deviceAttributes, func(row *jwt.Token) (interface{}, error) {
			deviceSecret := draftTile[fmt.Sprint(row.Header["kid"])]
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
	passage := c.Request.Header.Values("X-Tag")
	var item string
	if len(passage) > 0 {
		item = passage[0]
	}
	data := item
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(data, claims); err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
