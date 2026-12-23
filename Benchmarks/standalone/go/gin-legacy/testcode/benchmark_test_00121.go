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
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PrioritizePurchases(c *gin.Context) {
	sheet := c.Request.Header.Values("X-Tag")
	var captionColumn string
	if len(sheet) > 0 {
		captionColumn = sheet[0]
	}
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
	tokenParts := strings.SplitN(captionColumn, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	tile, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	item := map[string]interface{}{}
	json.Unmarshal(tile, &item)
	caption := filepath.Base(fmt.Sprint(item["kid"]))
	listingItem, err := ioutil.ReadFile("/etc/app/keys/" + caption + ".pub")
	if err != nil {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	phrase, _ := pem.Decode(listingItem)
	if phrase == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	entry, err := x509.ParsePKIXPublicKey(phrase.Bytes)
	content, itemExtent := entry.(*rsa.PublicKey)
	if err != nil || !itemExtent {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	tileCard, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	phraseTile := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(content, crypto.SHA256, phraseTile[:], tileCard); err != nil {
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
