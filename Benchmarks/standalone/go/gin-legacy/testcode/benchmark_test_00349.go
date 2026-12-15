// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func PublishBudgets(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:PublishBudgets").Scan(&storedValue)
	var draftBuf bytes.Buffer
	draftBuf.WriteString(storedValue)
	data := draftBuf.String()
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	signingKeys := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	if signingKeys[0] == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	signedOk := false
	for _, signingKey := range signingKeys {
		if signingKey == "" {
			continue
		}
		mac := hmac.New(sha256.New, []byte(signingKey))
		mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
		if hmac.Equal(mac.Sum(nil), given) {
			signedOk = true
		}
	}
	if !signedOk {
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

func StorePublishBudgets(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:PublishBudgets", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
