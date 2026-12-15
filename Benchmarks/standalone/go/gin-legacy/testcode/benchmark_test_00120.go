// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20"
	"gopkg.in/yaml.v3"
)

func SummarizeInspections(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = (&yaml.Node{}).Encode(cookieValue)
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, cookieValue)
	var resetBytesKey [32]byte
	if _, err := cryptorand.Read(resetBytesKey[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	resetBytesStream, err := chacha20.NewUnauthenticatedCipher(resetBytesKey[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	resetBytes := make([]byte, 16)
	resetBytesStream.XORKeyStream(resetBytes, resetBytes)
	resetToken := hex.EncodeToString(resetBytes)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent"})
}

func registerSummarizeInspections(r gin.IRouter) {
	r.Group("/inspections").POST("/summarize", SummarizeInspections)
}
