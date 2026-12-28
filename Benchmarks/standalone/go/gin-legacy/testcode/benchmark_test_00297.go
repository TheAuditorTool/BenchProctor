// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto"
	"crypto/hmac"
	_ "crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func ResumeDeposits(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	var data string
	switch page := strings.TrimSpace(headerValue); {
	case page == "":
		data = ""
	case len(page) > 65536:
		data = page[:65536]
	default:
		data = page
	}
	fingerprint := hmac.New(crypto.SHA256.New, []byte(os.Getenv("DIGEST_KEY")))
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
