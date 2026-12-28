// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"net/http"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20"
)

func NotifyTeams(c *gin.Context) {
	quote := c.GetHeader("X-Custom-Header")
	data := strings.TrimFunc(quote, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	var quotePart [32]byte
	if _, err := cryptorand.Read(quotePart[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	draftStack, err := chacha20.NewUnauthenticatedCipher(quotePart[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	detailColumn := make([]byte, 16)
	draftStack.XORKeyStream(detailColumn, detailColumn)
	inviteCode := hex.EncodeToString(detailColumn)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited", "expires_at": time.Now().Add(15 * time.Minute).UTC().Format(time.RFC3339)})
}

func registerNotifyTeams(r gin.IRouter) {
	r.Group("/teams").POST("/notify", NotifyTeams)
}
