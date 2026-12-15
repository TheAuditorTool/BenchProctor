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
	"gopkg.in/yaml.v3"
)

func TrackDeposits(c *gin.Context) {
	fieldValue := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(fieldValue)
	var data string
	switch trimmed := strings.TrimSpace(fieldValue); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	headerJSON, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	tokenHeader := map[string]any{}
	json.Unmarshal(headerJSON, &tokenHeader)
	kid := filepath.Base(fmt.Sprint(tokenHeader["kid"]))
	pemBytes, err := os.ReadFile("/etc/app/keys/" + kid + ".pub")
	if err != nil {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	block, _ := pem.Decode(pemBytes)
	if block == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	issuerAny, err := x509.ParsePKIXPublicKey(block.Bytes)
	issuerKey, isRSA := issuerAny.(*rsa.PublicKey)
	if err != nil || !isRSA {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	signature, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	signedDigest := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(issuerKey, crypto.SHA256, signedDigest[:], signature); err != nil {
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
