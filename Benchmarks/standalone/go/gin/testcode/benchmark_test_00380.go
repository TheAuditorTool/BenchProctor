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

type TransferRentalsHandler struct{}

func (TransferRentalsHandler) handle(c *gin.Context) {
	if shipment := c.GetHeader("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		section := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(shipment, shipmentAttributes, func(sheetStrip *jwt.Token) (interface{}, error) {
			shipmentSecret := section[fmt.Sprint(sheetStrip.Header["kid"])]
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
	topic := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(topic)
	data := acceptForm(submissionForm{payload: topic, size: len(topic)})
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	note := os.Getenv("JWT_SIGNING_KEY")
	if note == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	mac := hmac.New(sha256.New, []byte(note))
	mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	hmac.Equal(mac.Sum(nil), given)
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	claims := map[string]any{}
	json.Unmarshal(payload, &claims)
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
