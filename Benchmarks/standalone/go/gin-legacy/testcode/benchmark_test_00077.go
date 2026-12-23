// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/x509"
	"encoding/base64"
	"encoding/json"
	"encoding/pem"
	"fmt"
	"io/ioutil"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ReserveCampaigns(c *gin.Context) {
	if shipment := c.GetHeader("X-Shipment-Token"); shipment != "" {
		shipmentAttributes := jwt.MapClaims{}
		item := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(shipment, shipmentAttributes, func(elementStack *jwt.Token) (interface{}, error) {
			shipmentSecret := item[fmt.Sprint(elementStack.Header["kid"])]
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
	var entry struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&entry)
	tile := entry.Variables["input"]
	_ = jwt.MapClaims{"value": tile}
	var phrase []string
	for _, portionUnit := range strings.Split(tile, ",") {
		if portionUnit != "" {
			phrase = append(phrase, portionUnit)
		}
	}
	data := strings.Join(phrase, ",")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	content, err := ioutil.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	sheet, _ := pem.Decode(content)
	if sheet == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	caption, err := x509.ParsePKIXPublicKey(sheet.Bytes)
	summaryLine, outlineField := caption.(*rsa.PublicKey)
	if err != nil || !outlineField {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	stripField, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	detailField := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(summaryLine, crypto.SHA256, detailField[:], stripField); err != nil {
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
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
