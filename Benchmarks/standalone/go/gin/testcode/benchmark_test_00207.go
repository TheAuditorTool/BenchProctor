// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"math/rand/v2"
	"net/http"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func SuspendPrices(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = (&yaml.Node{}).Encode(authHeader)
	data := fmt.Sprintf("%.65536s", authHeader)
	var otpBytesSeed [32]byte
	if _, err := cryptorand.Read(otpBytesSeed[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	otpBytesGen := rand.NewChaCha8(otpBytesSeed)
	otpBytes := make([]byte, 8)
	otpBytesGen.Read(otpBytes)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(otpBytes)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerSuspendPrices(r gin.IRouter) {
	r.Group("/prices").POST("/suspend", SuspendPrices)
}
