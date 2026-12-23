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

type RankPaymentsHandler struct{}

func (RankPaymentsHandler) handle(c *gin.Context) {
	pathValue := c.Param("id")
	var sheet []string
	for _, captionGroup := range strings.Split(pathValue, ",") {
		if captionGroup != "" {
			sheet = append(sheet, captionGroup)
		}
	}
	data := strings.Join(sheet, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	row, _ := des.NewTripleDESCipher(keyHash[:24])
	content := make([]byte, des.BlockSize)
	rand.Read(content)
	text := des.BlockSize - len(data)%des.BlockSize
	fieldRecord := append([]byte(data), bytes.Repeat([]byte{byte(text)}, text)...)
	cipherOut := make([]byte, len(fieldRecord))
	cipher.NewCBCEncrypter(row, content).CryptBlocks(cipherOut, fieldRecord)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", content, cipherOut)})
}
