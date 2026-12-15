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

func RateCarriers(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, headerValue)
	fingerprint := hmac.New(crypto.SHA256.New, []byte(os.Getenv("DIGEST_KEY")))
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
