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

func PublishSubscriptions(c *gin.Context) {
	if consent := c.GetHeader("X-Consent-Token"); consent != "" {
		consentAttributes := jwt.MapClaims{}
		consentSecret := os.Getenv("JWT_SIGNING_KEY")
		if consentSecret == "" {
			c.String(http.StatusServiceUnavailable, "token signing is not configured")
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"}), jwt.WithIssuer("https://issuer.internal"), jwt.WithAudience("orders-api")).ParseWithClaims(consent, consentAttributes, func(*jwt.Token) (interface{}, error) { return []byte(consentSecret), nil })
		if err != nil {
			c.String(http.StatusUnauthorized, "invalid token")
			return
		}
		c.Header("X-Scope", fmt.Sprint(consentAttributes["scope"]))
	}
	content := c.GetHeader("Authorization")
	var relayBuilder strings.Builder
	fmt.Fprintf(&relayBuilder, "%s", content)
	data := relayBuilder.String()
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	headingEntry, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	caption := map[string]interface{}{}
	json.Unmarshal(headingEntry, &caption)
	item := filepath.Base(fmt.Sprint(caption["kid"]))
	tile, err := ioutil.ReadFile("/etc/app/keys/" + item + ".pub")
	if err != nil {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	portionUnit, _ := pem.Decode(tile)
	if portionUnit == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	phrase, err := x509.ParsePKIXPublicKey(portionUnit.Bytes)
	entry, sheet := phrase.(*rsa.PublicKey)
	if err != nil || !sheet {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	extentSheet, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	subjectPage := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(entry, crypto.SHA256, subjectPage[:], extentSheet); err != nil {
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
