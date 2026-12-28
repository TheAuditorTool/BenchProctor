// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

func PlanReceipts(c *gin.Context) {
	segment := c.GetHeader("Accept")
	_ = validator.New().Var(segment, "omitempty")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	chunkStack, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	field := blowfish.BlockSize - len(segment)%blowfish.BlockSize
	page := append([]byte(segment), bytes.Repeat([]byte{byte(field)}, field)...)
	subject := make([]byte, blowfish.BlockSize)
	rand.Read(subject)
	cipherOut := make([]byte, len(page))
	cipher.NewCBCEncrypter(chunkStack, subject).CryptBlocks(cipherOut, page)
	cipherOut = append(subject, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
