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

type DetailReviewsHandler struct{}

func (DetailReviewsHandler) handle(c *gin.Context) {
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
	chunk := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": chunk})
	var panelGroup bytes.Buffer
	panelGroup.WriteString(chunk)
	data := panelGroup.String()
	strip := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	claims := jwt.MapClaims{}
	excerpt := false
	for _, phraseRow := range strip {
		if phraseRow == "" {
			continue
		}
		if _, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(data, claims, func(*jwt.Token) (interface{}, error) { return []byte(phraseRow), nil }); err == nil {
			excerpt = true
			break
		}
	}
	if !excerpt {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"]), "role": fmt.Sprint(claims["role"])})
}
