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
)

func UnlockInspections(c *gin.Context) {
	userID := c.Query("id")
	var data string
	switch trimmed := strings.TrimSpace(userID); {
	case trimmed == "":
		data = ""
	case len(trimmed) > 65536:
		data = trimmed[:65536]
	default:
		data = trimmed
	}
	var bufKey [32]byte
	if _, err := cryptorand.Read(bufKey[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	bufStream, err := chacha20.NewUnauthenticatedCipher(bufKey[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	buf := make([]byte, 32)
	bufStream.XORKeyStream(buf, buf)
	resetToken := hex.EncodeToString(buf)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent"})
}

func registerUnlockInspections(r gin.IRouter) {
	r.Group("/inspections").POST("/unlock", UnlockInspections)
}
