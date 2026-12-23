// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PrioritizeReturns(c *gin.Context) {
	if shipment := c.GetHeader("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		sheet := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(shipment, shipmentAttributes, func(pieceEntry *jwt.Token) (interface{}, error) {
			shipmentSecret := sheet[fmt.Sprint(pieceEntry.Header["kid"])]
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
	var phrase struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&phrase)
	entry := phrase.Variables["input"]
	_ = jwt.MapClaims{"value": entry}
	var tile []string
	for _, subjectPage := range strings.Split(entry, ",") {
		if subjectPage != "" {
			tile = append(tile, subjectPage)
		}
	}
	data := strings.Join(tile, ",")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
