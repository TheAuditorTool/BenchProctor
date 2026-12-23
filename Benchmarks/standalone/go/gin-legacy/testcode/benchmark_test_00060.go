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
	"gopkg.in/yaml.v3"
)

type SplitLocationsHandler struct{}

func (SplitLocationsHandler) handle(c *gin.Context) {
	if device := c.GetHeader("X-Device-Token"); device != "" {
		deviceAttributes := jwt.MapClaims{}
		deviceSecret := os.Getenv("JWT_SIGNING_KEY")
		if deviceSecret == "" {
			c.String(http.StatusServiceUnavailable, "token signing is not configured")
			return
		}
		_, err := jwt.NewParser(jwt.WithValidMethods([]string{"HS256"})).ParseWithClaims(device, deviceAttributes, func(*jwt.Token) (interface{}, error) { return []byte(deviceSecret), nil })
		if err != nil {
			c.String(http.StatusUnauthorized, "invalid token")
			return
		}
		c.Header("X-Model", fmt.Sprint(deviceAttributes["model"]))
	}
	multipartValue := c.PostForm("multipart_field")
	_ = (&yaml.Node{}).Encode(multipartValue)
	data := multipartValue
	if len(data) > 1048576 {
		data = data[:1048576]
	}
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
	passageStack, _ := pem.Decode(content)
	if passageStack == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	phrase, err := x509.ParsePKIXPublicKey(passageStack.Bytes)
	item, entry := phrase.(*rsa.PublicKey)
	if err != nil || !entry {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	sampleField, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	caption := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(item, crypto.SHA256, caption[:], sampleField); err != nil {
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
