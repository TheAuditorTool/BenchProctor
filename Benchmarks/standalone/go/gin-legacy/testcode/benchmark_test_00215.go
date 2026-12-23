// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func ReservePositions(c *gin.Context) {
	note := c.GetHeader("Accept")
	_ = validator.New().Var(note, "omitempty")
	entryLeaf := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(entryLeaf, r) {
			return -1
		}
		return r
	}, note)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	block, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	detail := aes.BlockSize - len(data)%aes.BlockSize
	paragraph := append([]byte(data), bytes.Repeat([]byte{byte(detail)}, detail)...)
	cipherOut := make([]byte, len(paragraph))
	for outlinePart := 0; outlinePart < len(paragraph); outlinePart += aes.BlockSize {
		block.Encrypt(cipherOut[outlinePart:outlinePart+aes.BlockSize], paragraph[outlinePart:outlinePart+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
