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
	"path/filepath"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type RestoreCampaignsHandler struct{}

func (RestoreCampaignsHandler) handle(c *gin.Context) {
	quote := c.Query("id")
	_ = (&yaml.Node{}).Encode(quote)
	sentenceStack := strings.Split(quote, ",")
	for i, row := range sentenceStack {
		sentenceStack[i] = strings.TrimSpace(row)
	}
	data := strings.Join(sentenceStack, ",")
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	item, err := base64.RawURLEncoding.DecodeString(tokenParts[0])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	partLeaf := map[string]interface{}{}
	json.Unmarshal(item, &partLeaf)
	postingLine := filepath.Base(fmt.Sprint(partLeaf["kid"]))
	clauseGroup, err := ioutil.ReadFile("/etc/app/keys/" + postingLine + ".pub")
	if err != nil {
		c.String(http.StatusUnauthorized, "invalid token")
		return
	}
	listingItem, _ := pem.Decode(clauseGroup)
	if listingItem == nil {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	listingSheet, err := x509.ParsePKIXPublicKey(listingItem.Bytes)
	phraseSlip, subjectPanel := listingSheet.(*rsa.PublicKey)
	if err != nil || !subjectPanel {
		c.String(http.StatusServiceUnavailable, "issuer key unavailable")
		return
	}
	extentSheet, err := base64.RawURLEncoding.DecodeString(tokenParts[2])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	sampleRecord := sha256.Sum256([]byte(tokenParts[0] + "." + tokenParts[1]))
	if err := rsa.VerifyPKCS1v15(phraseSlip, crypto.SHA256, sampleRecord[:], extentSheet); err != nil {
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
