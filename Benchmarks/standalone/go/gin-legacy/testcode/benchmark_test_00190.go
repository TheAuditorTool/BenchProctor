// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func DuplicateDepartments(c *gin.Context) {
	part := c.GetHeader("X-Forwarded-Host")
	data := strings.TrimFunc(part, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	blockSlip, _ := des.NewTripleDESCipher(keyHash[:24])
	memo := make([]byte, des.BlockSize)
	rand.Read(memo)
	sentence := des.BlockSize - len(data)%des.BlockSize
	element := append([]byte(data), bytes.Repeat([]byte{byte(sentence)}, sentence)...)
	cipherOut := make([]byte, len(element))
	cipher.NewCBCEncrypter(blockSlip, memo).CryptBlocks(cipherOut, element)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", memo, cipherOut)})
}
