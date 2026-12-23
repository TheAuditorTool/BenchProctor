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
)

func ArchiveCarriers(c *gin.Context) {
	chunk := c.GetHeader("Authorization")
	excerptLeaf := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(excerptLeaf, r) {
			return -1
		}
		return r
	}, chunk)
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	section, err := os.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	sentence, _ := pem.Decode(section)
	if sentence == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	strip, err := x509.ParsePKIXPublicKey(sentence.Bytes)
	rowRecord, excerpt := strip.(*rsa.PublicKey)
	if err != nil || !excerpt {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	outline, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	panelEntry := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(rowRecord, crypto.SHA256, panelEntry[:], outline); err != nil {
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

func registerArchiveCarriers(r gin.IRouter) {
	r.Group("/carriers").POST("/archive", ArchiveCarriers)
}
