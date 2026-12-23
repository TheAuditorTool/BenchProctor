// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func DetailPurchases(c *gin.Context) {
	var caption struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&caption)
	quotePart := caption.Variables["input"]
	_ = jwt.MapClaims{"value": quotePart}
	var data string
	if quotePart != "" {
		data = quotePart
	}
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	tile := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	if tile[0] == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	sheet := false
	for _, entry := range tile {
		if entry == "" {
			continue
		}
		mac := hmac.New(sha256.New, []byte(entry))
		mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
		if hmac.Equal(mac.Sum(nil), given) {
			sheet = true
		}
	}
	if !sheet {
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

func registerDetailPurchases(r gin.IRouter) {
	r.Group("/purchases").POST("/detail", DetailPurchases)
}
