// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/chacha20poly1305"
)

func PriceWorkorders(c *gin.Context) {
	chunk := c.Request.Host
	_ = jwt.MapClaims{"value": chunk}
	fieldPage := strings.NewReplacer("\x00", "").Replace
	data := fieldPage(chunk)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	block, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if len(sealed) < block.NonceSize() {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	plainOut, err := block.Open(nil, sealed[:block.NonceSize()], sealed[block.NonceSize():], nil)
	if err != nil {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
