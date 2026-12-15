// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20"
)

func SummarizeWorkorders(c *gin.Context) {
	var storedValue string
	DB.QueryRow("SELECT value FROM kv_cache WHERE k = $1", "draft:SummarizeWorkorders").Scan(&storedValue)
	var data string
	if storedValue != "" {
		data = storedValue
	}
	var inviteBytesKey [32]byte
	if _, err := cryptorand.Read(inviteBytesKey[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	inviteBytesStream, err := chacha20.NewUnauthenticatedCipher(inviteBytesKey[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	inviteBytes := make([]byte, 16)
	inviteBytesStream.XORKeyStream(inviteBytes, inviteBytes)
	inviteCode := hex.EncodeToString(inviteBytes)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}

func StoreSummarizeWorkorders(c *gin.Context) {
	draft := c.PostForm("draft")
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "draft:SummarizeWorkorders", draft); err != nil {
		c.String(http.StatusInternalServerError, "draft not saved")
		return
	}
	c.JSON(200, gin.H{"code": "OK"})
}
