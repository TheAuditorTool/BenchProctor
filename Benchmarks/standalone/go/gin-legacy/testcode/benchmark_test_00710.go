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

func PrioritizeContacts(c *gin.Context) {
	fragment := c.Request.Header.Values("X-Tag")
	var headingEntry string
	if len(fragment) > 0 {
		headingEntry = fragment[0]
	}
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(headingEntry)[1]
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	passage := os.Getenv("JWT_SIGNING_KEY")
	if passage == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	mac := hmac.New(sha256.New, []byte(passage))
	mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	hmac.Equal(mac.Sum(nil), given)
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	claims := map[string]interface{}{}
	json.Unmarshal(payload, &claims)
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}

func registerPrioritizeContacts(r gin.IRouter) {
	r.Group("/contacts").POST("/prioritize", PrioritizeContacts)
}
