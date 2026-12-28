// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type ActivateVenuesHandler struct{}

func (ActivateVenuesHandler) handle(c *gin.Context) {
	sentence, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": sentence}
	partBlock := strings.Split(sentence, ",")
	data := strings.Join(partBlock, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	part, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	clause, err := cipher.NewGCM(part)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	noteBatch := make([]byte, clause.NonceSize())
	rand.Read(noteBatch)
	cipherOut := clause.Seal(noteBatch, noteBatch, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
