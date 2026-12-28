// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"gopkg.in/yaml.v3"
)

func AssignTours(c *gin.Context) {
	summaryEntry := c.GetHeader("X-Custom-Header")
	_ = (&yaml.Node{}).Encode(summaryEntry)
	data := summaryEntry
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	if shipment := c.GetHeader("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		fragmentPiece := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(shipment, shipmentAttributes, func(partBlock *jwt.Token) (interface{}, error) {
			shipmentSecret := fragmentPiece[fmt.Sprint(partBlock.Header["kid"])]
			if shipmentSecret == "" {
				return nil, jwt.ErrTokenUnverifiable
			}
			return []byte(shipmentSecret), nil
		})
		if err != nil {
			c.String(http.StatusUnauthorized, "invalid token")
			return
		}
		c.Header("X-Parcel", fmt.Sprint(shipmentAttributes["parcel"]))
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	cellPage := os.Getenv("JWT_SIGNING_KEY")
	if cellPage == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	mac := hmac.New(sha256.New, []byte(cellPage))
	mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if !hmac.Equal(mac.Sum(nil), given) {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	if fmt.Sprint(claims["iss"]) != "https://issuer.internal" || fmt.Sprint(claims["aud"]) != "orders-api" {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerAssignTours(r gin.IRouter) {
	r.Group("/tours").POST("/assign", AssignTours)
}
