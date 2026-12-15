// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func PauseBadges(c *gin.Context) {
	cookieValue, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": cookieValue}
	invisible := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(invisible, r) {
			return -1
		}
		return r
	}, cookieValue)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	tokenBlock, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	tokenAEAD, err := cipher.NewGCM(tokenBlock)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if len(sealed) < tokenAEAD.NonceSize() {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	plainOut, err := tokenAEAD.Open(nil, sealed[:tokenAEAD.NonceSize()], sealed[tokenAEAD.NonceSize():], nil)
	if err != nil {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
