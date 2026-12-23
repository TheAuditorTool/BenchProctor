// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/binary"
	"fmt"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20"
)

func ApproveProjects(c *gin.Context) {
	headerValue := c.GetHeader("X-Custom-Header")
	posting := strings.NewReplacer("\x00", "").Replace
	data := posting(headerValue)
	var cellPage [32]byte
	if _, err := cryptorand.Read(cellPage[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	quote, err := chacha20.NewUnauthenticatedCipher(cellPage[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	extent := make([]byte, 8)
	quote.XORKeyStream(extent, extent)
	otpCode := fmt.Sprintf("%06d", binary.BigEndian.Uint64(extent)%1000000)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "login_otp:"+data, otpCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "challenge_sent"})
}

func registerApproveProjects(r gin.IRouter) {
	r.Group("/projects").POST("/approve", ApproveProjects)
}
