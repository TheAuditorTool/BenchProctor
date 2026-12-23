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
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/blowfish"
	"gopkg.in/yaml.v3"
)

type NotifyDriversHandler struct{}

func (NotifyDriversHandler) handle(c *gin.Context) {
	posting := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(posting)
	entryPanel := strings.Split(posting, ",")
	for i, field := range entryPanel {
		entryPanel[i] = strings.TrimSpace(field)
	}
	data := strings.Join(entryPanel, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	subject, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	chunk := blowfish.BlockSize - len(data)%blowfish.BlockSize
	note := append([]byte(data), bytes.Repeat([]byte{byte(chunk)}, chunk)...)
	fragmentRow := make([]byte, blowfish.BlockSize)
	rand.Read(fragmentRow)
	cipherOut := make([]byte, len(note))
	cipher.NewCBCEncrypter(subject, fragmentRow).CryptBlocks(cipherOut, note)
	cipherOut = append(fragmentRow, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
