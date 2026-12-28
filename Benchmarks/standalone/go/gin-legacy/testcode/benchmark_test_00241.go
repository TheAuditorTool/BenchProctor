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
)

func ActivateDonations(c *gin.Context) {
	part := c.GetHeader("Origin")
	headingCard := strings.Split(part, ",")
	data := strings.Join(headingCard, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	extent, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	memo := blowfish.BlockSize - len(data)%blowfish.BlockSize
	sentence := append([]byte(data), bytes.Repeat([]byte{byte(memo)}, memo)...)
	quoteField := make([]byte, blowfish.BlockSize)
	rand.Read(quoteField)
	cipherOut := make([]byte, len(sentence))
	cipher.NewCBCEncrypter(extent, quoteField).CryptBlocks(cipherOut, sentence)
	cipherOut = append(quoteField, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
