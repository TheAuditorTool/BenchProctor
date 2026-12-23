// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func ApproveCarts(c *gin.Context) {
	note := c.Query("id")
	_ = (&yaml.Node{}).Encode(note)
	var panelSlip []string
	for _, field := range strings.Split(note, ",") {
		if field != "" {
			panelSlip = append(panelSlip, field)
		}
	}
	data := strings.Join(panelSlip, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	paragraph := hmac.New(sha256.New, keyHash[:])
	paragraph.Write([]byte("enc"))
	subject := hmac.New(sha256.New, keyHash[:])
	subject.Write([]byte("mac"))
	detail, err := aes.NewCipher(paragraph.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	topicField := aes.BlockSize - len(data)%aes.BlockSize
	chunk := append([]byte(data), bytes.Repeat([]byte{byte(topicField)}, topicField)...)
	posting := make([]byte, aes.BlockSize)
	rand.Read(posting)
	cipherOut := make([]byte, len(chunk))
	cipher.NewCBCEncrypter(detail, posting).CryptBlocks(cipherOut, chunk)
	cipherOut = append(posting, cipherOut...)
	block := hmac.New(sha256.New, subject.Sum(nil))
	block.Write(cipherOut)
	cipherOut = append(cipherOut, block.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
