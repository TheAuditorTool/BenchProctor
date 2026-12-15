// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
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
)

func ReopenTransfers(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:ReopenTransfers").Scan(&storedValue)
	requestCtx := context.WithValue(context.Background(), ctxKey("request_value"), storedValue)
	data, _ := requestCtx.Value(ctxKey("request_value")).(string)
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
	tokenHeader := map[string]interface{}{}
	json.Unmarshal(headerJSON, &tokenHeader)
	kid := filepath.Base(fmt.Sprint(tokenHeader["kid"]))
	pemBytes, err := ioutil.ReadFile("/etc/app/keys/" + kid + ".pub")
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
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func StoreReopenTransfers(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:ReopenTransfers", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
