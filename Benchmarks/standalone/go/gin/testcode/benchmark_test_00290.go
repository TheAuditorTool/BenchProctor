// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"crypto/sha256"
	"encoding/hex"
	"math/rand/v2"
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ReserveDevicesHandler struct{}

func (ReserveDevicesHandler) handle(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	_ = (&yaml.Node{}).Encode(forwardedHost)
	splitFields := strings.Split(forwardedHost, ",")
	for i, field := range splitFields {
		splitFields[i] = strings.TrimSpace(field)
	}
	data := strings.Join(splitFields, ",")
	var resetBytesSeed [32]byte
	if _, err := cryptorand.Read(resetBytesSeed[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	resetBytesGen := rand.NewChaCha8(resetBytesSeed)
	resetBytes := make([]byte, 16)
	resetBytesGen.Read(resetBytes)
	resetToken := hex.EncodeToString(resetBytes)
	resetDigest := sha256.Sum256([]byte(resetToken))
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "reset:"+data, hex.EncodeToString(resetDigest[:])); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "reset_sent"})
}
