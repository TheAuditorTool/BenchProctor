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

func ReviewCarriers(c *gin.Context) {
	forwardedHost := c.GetHeader("X-Forwarded-Host")
	var chunk strings.Builder
	fmt.Fprintf(&chunk, "%s", forwardedHost)
	data := chunk.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	recordSheet, _ := des.NewTripleDESCipher(keyHash[:24])
	subject := make([]byte, des.BlockSize)
	rand.Read(subject)
	posting := des.BlockSize - len(data)%des.BlockSize
	note := append([]byte(data), bytes.Repeat([]byte{byte(posting)}, posting)...)
	cipherOut := make([]byte, len(note))
	cipher.NewCBCEncrypter(recordSheet, subject).CryptBlocks(cipherOut, note)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", subject, cipherOut)})
}
