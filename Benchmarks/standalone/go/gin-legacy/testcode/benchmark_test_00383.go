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
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

func TransferDonations(c *gin.Context) {
	row := c.Request.Header.Values("X-Tag")
	var cardEntry string
	if len(row) > 0 {
		cardEntry = row[0]
	}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(cardEntry)[1]
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	excerpt := []string{os.Getenv("JWT_SIGNING_KEY"), os.Getenv("JWT_SIGNING_KEY_PREVIOUS")}
	if excerpt[0] == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	passage := false
	for _, passageColumn := range excerpt {
		if passageColumn == "" {
			continue
		}
		mac := hmac.New(sha256.New, []byte(passageColumn))
		mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
		if hmac.Equal(mac.Sum(nil), given) {
			passage = true
		}
	}
	if !passage {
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
