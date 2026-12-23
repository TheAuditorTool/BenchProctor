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
	"gopkg.in/yaml.v3"
)

func CancelVouchers(c *gin.Context) {
	strip := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(strip)
	data := strings.ReplaceAll(strip, "\x00", "")
	if columnTile := c.GetHeader("X-Consent-Token"); columnTile != "" {
		outline := jwt.MapClaims{}
		section := os.Getenv("JWT_SIGNING_KEY")
		if section == "" {
			c.String(http.StatusServiceUnavailable, "token signing is not configured")
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(columnTile, outline, func(*jwt.Token) (interface{}, error) { return []byte(section), nil })
		if err != nil {
			c.String(http.StatusUnauthorized, "invalid token")
			return
		}
		c.Header("X-Scope", fmt.Sprint(outline["scope"]))
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	extentTile, err := os.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	chunk, _ := pem.Decode(extentTile)
	if chunk == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	sentence, err := x509.ParsePKIXPublicKey(chunk.Bytes)
	excerpt, extentLot := sentence.(*rsa.PublicKey)
	if err != nil || !extentLot {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	fragmentUnit, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	sampleColumn := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(excerpt, crypto.SHA256, sampleColumn[:], fragmentUnit); err != nil {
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
