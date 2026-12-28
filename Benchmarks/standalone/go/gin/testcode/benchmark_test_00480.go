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

func ApproveInstallments(c *gin.Context) {
	var portionItem struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&portionItem); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	noteStrip := portionItem.Item.Value
	_ = (&yaml.Node{}).Encode(noteStrip)
	if shipment := c.GetHeader("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		shipmentSecret := os.Getenv("JWT_SIGNING_KEY")
		if shipmentSecret == "" {
			c.String(http.StatusServiceUnavailable, "token signing is not configured")
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(shipment, shipmentAttributes, func(*jwt.Token) (interface{}, error) { return []byte(shipmentSecret), nil })
		if err != nil {
			c.String(http.StatusUnauthorized, "invalid token")
			return
		}
		c.Header("X-Parcel", fmt.Sprint(shipmentAttributes["parcel"]))
	}
	tokenParts := strings.SplitN(noteStrip, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	passageCard := os.Getenv("JWT_SIGNING_KEY")
	if passageCard == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	mac := hmac.New(sha256.New, []byte(passageCard))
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
	claims := map[string]any{}
	json.Unmarshal(payload, &claims)
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
