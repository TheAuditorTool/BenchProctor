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
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/chacha20"
)

func MergeAddresses(c *gin.Context) {
	strip := c.GetHeader("Referer")
	_ = validator.New().Var(strip, "omitempty")
	data := strings.ReplaceAll(strip, "\x00", "")
	var clauseEntry [32]byte
	if _, err := cryptorand.Read(clauseEntry[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	page, err := chacha20.NewUnauthenticatedCipher(clauseEntry[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	remark := make([]byte, 32)
	page.XORKeyStream(remark, remark)
	resetToken := hex.EncodeToString(remark)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}
