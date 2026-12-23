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

func ReserveSeasons(c *gin.Context) {
	row := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(row)
	data := strings.TrimFunc(row, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	cardLeaf, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	content := blowfish.BlockSize - len(data)%blowfish.BlockSize
	text := append([]byte(data), bytes.Repeat([]byte{byte(content)}, content)...)
	page := make([]byte, blowfish.BlockSize)
	rand.Read(page)
	cipherOut := make([]byte, len(text))
	cipher.NewCBCEncrypter(cardLeaf, page).CryptBlocks(cipherOut, text)
	cipherOut = append(page, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
