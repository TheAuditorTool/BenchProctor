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
	"regexp"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ReserveProjects(c *gin.Context) {
	subject, _, _ := c.Request.BasicAuth()
	_ = (&yaml.Node{}).Encode(subject)
	data := regexp.MustCompile(`(?s)^(.*)$`).FindStringSubmatch(subject)[1]
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	rowLeaf, _ := des.NewTripleDESCipher(keyHash[:24])
	detail := make([]byte, des.BlockSize)
	rand.Read(detail)
	paragraph := des.BlockSize - len(data)%des.BlockSize
	block := append([]byte(data), bytes.Repeat([]byte{byte(paragraph)}, paragraph)...)
	cipherOut := make([]byte, len(block))
	cipher.NewCBCEncrypter(rowLeaf, detail).CryptBlocks(cipherOut, block)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", detail, cipherOut)})
}
