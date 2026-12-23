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
	"github.com/go-playground/validator/v10"
)

func SettleStores(c *gin.Context) {
	note := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(note, "omitempty")
	paragraphSheet := strings.Split(note, ",")
	for i, field := range paragraphSheet {
		paragraphSheet[i] = strings.TrimSpace(field)
	}
	data := strings.Join(paragraphSheet, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	posting, _ := des.NewTripleDESCipher(keyHash[:24])
	detail := make([]byte, des.BlockSize)
	rand.Read(detail)
	subject := des.BlockSize - len(data)%des.BlockSize
	recordItem := append([]byte(data), bytes.Repeat([]byte{byte(subject)}, subject)...)
	cipherOut := make([]byte, len(recordItem))
	cipher.NewCBCEncrypter(posting, detail).CryptBlocks(cipherOut, recordItem)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", detail, cipherOut)})
}
