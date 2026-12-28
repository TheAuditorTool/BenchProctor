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

type PriceContactsHandler struct{}

func (PriceContactsHandler) handle(c *gin.Context) {
	phrase, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	data := phrase
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	cardUnit, err := os.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	section, _ := pem.Decode(cardUnit)
	if section == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	topic, err := x509.ParsePKIXPublicKey(section.Bytes)
	postingBlock, itemSlip := topic.(*rsa.PublicKey)
	if err != nil || !itemSlip {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	partRecord, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	headingBlock := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(postingBlock, crypto.SHA256, headingBlock[:], partRecord); err != nil {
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
