// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SummarizeEvents(c *gin.Context) {
	if shipment := c.GetHeader("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		shipmentSecret := os.Getenv("JWT_SIGNING_KEY")
		if shipmentSecret == "" {
			c.String(http.StatusServiceUnavailable, "token signing is not configured")
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(shipment, shipmentAttributes, func(*jwt.Token) (interface{}, error) { return []byte(shipmentSecret), nil })
		if err != nil {
			c.String(http.StatusUnauthorized, "invalid token")
			return
		}
		c.Header("X-Parcel", fmt.Sprint(shipmentAttributes["parcel"]))
	}
	entryExtent := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": entryExtent})
	var chunk bytes.Buffer
	chunk.WriteString(entryExtent)
	data := chunk.String()
	claims := jwt.MapClaims{}
	if _, _, err := jwt.NewParser().ParseUnverified(data, claims); err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
