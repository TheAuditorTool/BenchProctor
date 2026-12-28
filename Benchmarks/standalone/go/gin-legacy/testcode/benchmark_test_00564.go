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
	"github.com/go-playground/validator/v10"
)

func PinCarts(c *gin.Context) {
	sentence := c.GetHeader("Accept")
	_ = validator.New().Var(sentence, "omitempty")
	draftColumn := strings.NewReplacer("\x00", "").Replace
	data := draftColumn(sentence)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	extent, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	memo, err := cipher.NewGCM(extent)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	phrasePiece := make([]byte, memo.NonceSize())
	rand.Read(phrasePiece)
	cipherOut := memo.Seal(phrasePiece, phrasePiece, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
