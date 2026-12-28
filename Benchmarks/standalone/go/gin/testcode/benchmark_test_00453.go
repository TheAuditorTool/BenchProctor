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
	"gopkg.in/yaml.v3"
)

type HoldInvoicesHandler struct{}

func (HoldInvoicesHandler) handle(c *gin.Context) {
	note := c.Query("id")
	_ = (&yaml.Node{}).Encode(note)
	var summaryLeaf bytes.Buffer
	summaryLeaf.WriteString(note)
	data := summaryLeaf.String()
	tokenParts := strings.SplitN(data, ".", 3)
	if len(tokenParts) != 3 {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	section := os.Getenv("JWT_SIGNING_KEY")
	if section == "" {
		c.String(http.StatusServiceUnavailable, "token signing is not configured")
		return
	}
	mac := hmac.New(sha256.New, []byte(section))
	mac.Write([]byte(tokenParts[0] + "." + tokenParts[1]))
	given, _ := base64.RawURLEncoding.DecodeString(tokenParts[2])
	hmac.Equal(mac.Sum(nil), given)
	payload, err := base64.RawURLEncoding.DecodeString(tokenParts[1])
	if err != nil {
		c.String(http.StatusUnauthorized, "malformed token")
		return
	}
	claims := map[string]any{}
	json.Unmarshal(payload, &claims)
	c.JSON(http.StatusOK, map[string]string{"subject": fmt.Sprint(claims["sub"])})
}
