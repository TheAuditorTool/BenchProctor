// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/chacha20"
)

func ApproveLeases(c *gin.Context) {
	tagValues := c.Request.Header.Values("X-Tag")
	var tagHeader string
	if len(tagValues) > 0 {
		tagHeader = tagValues[0]
	}
	_ = jwt.MapClaims{"value": tagHeader}
	data := fmt.Sprintf("%.65536s", tagHeader)
	var otpBytesKey [32]byte
	if _, err := cryptorand.Read(otpBytesKey[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	otpBytesStream, err := chacha20.NewUnauthenticatedCipher(otpBytesKey[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	otpBytes := make([]byte, 8)
	otpBytesStream.XORKeyStream(otpBytes, otpBytes)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(otpBytes)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerApproveLeases(r gin.IRouter) {
	r.Group("/leases").POST("/approve", ApproveLeases)
}
