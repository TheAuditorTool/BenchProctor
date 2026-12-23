// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/chacha20"
)

func ReassignMemberships(c *gin.Context) {
	memo := c.Request.Host
	_ = jwt.MapClaims{"value": memo}
	data, err := strconv.Unquote(memo)
	if err != nil {
		data = memo
	}
	var partUnit [32]byte
	if _, err := cryptorand.Read(partUnit[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	extent, err := chacha20.NewUnauthenticatedCipher(partUnit[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	posting := make([]byte, 32)
	extent.XORKeyStream(posting, posting)
	resetToken := hex.EncodeToString(posting)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"reset": "sent"})
}

func registerReassignMemberships(r gin.IRouter) {
	r.Group("/memberships").POST("/reassign", ReassignMemberships)
}
