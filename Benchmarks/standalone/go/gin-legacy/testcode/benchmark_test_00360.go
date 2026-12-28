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
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ExtendPurchases(c *gin.Context) {
	pieceCard := c.Query("id")
	_ = (&yaml.Node{}).Encode(pieceCard)
	data, _ := strings.CutPrefix(pieceCard, "\ufeff")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	textEntry, err := ioutil.ReadFile("/etc/app/keys/issuer.pub")
	if err != nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	tileStack, _ := pem.Decode(textEntry)
	if tileStack == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	titleColumn, err := x509.ParsePKIXPublicKey(tileStack.Bytes)
	partPage, detailRecord := titleColumn.(*rsa.PublicKey)
	if err != nil || !detailRecord {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	elementColumn, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	snapshotLeaf := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(partPage, crypto.SHA256, snapshotLeaf[:], elementColumn); err != nil {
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
