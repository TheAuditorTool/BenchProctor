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

func BatchShifts(c *gin.Context) {
	memo := c.GetHeader("X-Forwarded-For")
	_ = (&yaml.Node{}).Encode(memo)
	reshapeTile := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(reshapeTile, memo)
	var clausePage [32]byte
	if _, err := cryptorand.Read(clausePage[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	quote, err := chacha20.NewUnauthenticatedCipher(clausePage[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	text := make([]byte, 16)
	quote.XORKeyStream(text, text)
	resetToken := hex.EncodeToString(text)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent"})
}
