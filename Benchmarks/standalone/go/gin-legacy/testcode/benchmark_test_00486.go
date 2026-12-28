// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20"
)

type UnlockInspectionsHandler struct{}

func (UnlockInspectionsHandler) handle(c *gin.Context) {
	remark := c.Query("id")
	data := strings.TrimFunc(remark, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var remarkCard [32]byte
	if _, err := cryptorand.Read(remarkCard[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cell, err := chacha20.NewUnauthenticatedCipher(remarkCard[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	quote := make([]byte, 16)
	cell.XORKeyStream(quote, quote)
	resetToken := hex.EncodeToString(quote)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
