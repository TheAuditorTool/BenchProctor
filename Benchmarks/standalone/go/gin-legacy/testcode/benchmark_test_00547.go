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

func ArchiveBalances(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	stripTile := strings.Split(authHeader, ",")
	data := strings.Join(stripTile, " ")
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
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	excerpt, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	quote := map[string]interface{}{}
	json.Unmarshal(excerpt, &quote)
	detailField := filepath.Base(fmt.Sprint(quote["kid"]))
	slotStrip, err := ioutil.ReadFile("/etc/app/keys/" + detailField + ".pub")
	if err != nil {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	clausePage, _ := pem.Decode(slotStrip)
	if clausePage == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	listingSheet, err := x509.ParsePKIXPublicKey(clausePage.Bytes)
	remarkLine, rowBatch := listingSheet.(*rsa.PublicKey)
	if err != nil || !rowBatch {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	summaryGroup, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	contentRow := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(remarkLine, crypto.SHA256, contentRow[:], summaryGroup); err != nil {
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

func registerArchiveBalances(r gin.IRouter) {
	r.Group("/balances").POST("/archive", ArchiveBalances)
}
