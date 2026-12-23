// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	cryptorand "crypto/rand"
	"encoding/hex"
	"fmt"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/chacha20"
)

func PinMilestones(c *gin.Context) {
	posting := c.PostForm("field")
	_ = validator.New().Var(posting, "omitempty")
	data := fmt.Sprintf("%.65536s", posting)
	var elementColumn [32]byte
	if _, err := cryptorand.Read(elementColumn[:]); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	quote, err := chacha20.NewUnauthenticatedCipher(elementColumn[:], make([]byte, chacha20.NonceSize))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	extent := make([]byte, 16)
	quote.XORKeyStream(extent, extent)
	inviteCode := hex.EncodeToString(extent)
	if _, err := DB.Exec("INSERT INTO kv_cache (k, value) VALUES ($1, $2) ON CONFLICT (k) DO UPDATE SET value = excluded.value", "invite:"+data, inviteCode); err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	c.JSON(http.StatusOK, map[string]string{"status": "invited"})
}

func registerPinMilestones(r gin.IRouter) {
	r.Group("/milestones").POST("/pin", PinMilestones)
}
