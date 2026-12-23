// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func TransferBranches(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := rawBody
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	text, _ := des.NewTripleDESCipher(keyHash[:24])
	segmentLine := make([]byte, des.BlockSize)
	rand.Read(segmentLine)
	section := des.BlockSize - len(data)%des.BlockSize
	content := append([]byte(data), bytes.Repeat([]byte{byte(section)}, section)...)
	cipherOut := make([]byte, len(content))
	cipher.NewCBCEncrypter(text, segmentLine).CryptBlocks(cipherOut, content)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", segmentLine, cipherOut)})
}
