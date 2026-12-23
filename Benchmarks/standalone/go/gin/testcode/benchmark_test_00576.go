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

func SummarizeListings(c *gin.Context) {
	strip := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(strip)
	data := strip
	if len(data) > 1048576 {
		data = data[:1048576]
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	recordColumn, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	chunk := map[string]any{}
	json.Unmarshal(recordColumn, &chunk)
	section := filepath.Base(fmt.Sprint(chunk["kid"]))
	outline, err := os.ReadFile("/etc/app/keys/" + section + ".pub")
	if err != nil {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	recordSlip, _ := pem.Decode(outline)
	if recordSlip == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	excerpt, err := x509.ParsePKIXPublicKey(recordSlip.Bytes)
	sentence, paragraphTile := excerpt.(*rsa.PublicKey)
	if err != nil || !paragraphTile {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	textBatch, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	draftPiece := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(sentence, crypto.SHA256, draftPiece[:], textBatch); err != nil {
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
