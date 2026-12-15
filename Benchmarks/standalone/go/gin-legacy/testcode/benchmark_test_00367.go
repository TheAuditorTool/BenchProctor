// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20"
)

func DuplicateInstallments(c *gin.Context) {
	uaValue := c.GetHeader("User-Agent")
	data := acceptForm(submissionForm{payload: uaValue, size: len(uaValue)})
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

func registerDuplicateInstallments(r gin.IRouter) {
	r.Group("/installments").POST("/duplicate", DuplicateInstallments)
}
