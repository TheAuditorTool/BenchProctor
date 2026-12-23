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
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func FinalizeLocations(c *gin.Context) {
	if device := c.GetHeader("X-Device-Token"); device != "" {
		deviceAttributes := jwt.MapClaims{}
		deviceSecret := os.Getenv("JWT_SIGNING_KEY")
		if deviceSecret == "" {
			c.String(http.StatusServiceUnavailable, "token signing is not configured")
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(device, deviceAttributes, func(*jwt.Token) (interface{}, error) { return []byte(deviceSecret), nil })
		if err != nil {
			c.String(http.StatusUnauthorized, "invalid token")
			return
		}
		c.Header("X-Model", fmt.Sprint(deviceAttributes["model"]))
	}
	excerpt := c.Request.Host
	data := strings.Join(strings.FieldsFunc(excerpt, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	segmentLine, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	sentence := map[string]any{}
	json.Unmarshal(segmentLine, &sentence)
	section := filepath.Base(fmt.Sprint(sentence["kid"]))
	chunkColumn, err := os.ReadFile("/etc/app/keys/" + section + ".pub")
	if err != nil {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	outline, _ := pem.Decode(chunkColumn)
	if outline == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	chunk, err := x509.ParsePKIXPublicKey(outline.Bytes)
	strip, recordSlip := chunk.(*rsa.PublicKey)
	if err != nil || !recordSlip {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	summaryBatch, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	stripRow := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(strip, crypto.SHA256, stripRow[:], summaryBatch); err != nil {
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
