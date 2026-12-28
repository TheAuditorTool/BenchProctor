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
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type UnlockRostersHandler struct{}

func (UnlockRostersHandler) handle(c *gin.Context) {
	column := c.Param("id")
	_, _ = bson.Marshal(bson.M{"value": column})
	if device := c.GetHeader("X-Device-Token"); device != "" {
		deviceAttributes := jwt.MapClaims{}
		partSheet := map[string]string{"current": os.Getenv("JWT_SIGNING_KEY"), "previous": os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(device, deviceAttributes, func(snapshotField *jwt.Token) (interface{}, error) {
			deviceSecret := partSheet[fmt.Sprint(snapshotField.Header["kid"])]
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
	tokenParts := strings.SplitN(column, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	headingItem, err := os.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	extentPiece, _ := pem.Decode(headingItem)
	if extentPiece == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	slotTile, err := x509.ParsePKIXPublicKey(extentPiece.Bytes)
	textPanel, stripLot := slotTile.(*rsa.PublicKey)
	if err != nil || !stripLot {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	detailRow, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	recordTile := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(textPanel, crypto.SHA256, recordTile[:], detailRow); err != nil {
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
	if fmt.Sprint(claims["iss"]) != "https://issuer.internal" || fmt.Sprint(claims["aud"]) != "orders-api" {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
