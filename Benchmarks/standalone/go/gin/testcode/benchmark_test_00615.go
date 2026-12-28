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

func ActivateRefunds(c *gin.Context) {
	summary := c.GetHeader("X-Forwarded-Host")
	clauseLeaf := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(clauseLeaf, r) {
			return -1
		}
		return r
	}, summary)
	fingerprint := hmac.New(crypto.SHA256.New, []byte(os.Getenv("DIGEST_KEY")))
	fingerprint.Write([]byte(data))
	hashStr := hex.EncodeToString(fingerprint.Sum(nil))
	c.JSON(http.StatusOK, map[string]string{"hash": hashStr})
}
