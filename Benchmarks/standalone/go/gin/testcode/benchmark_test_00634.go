// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/blowfish"
	"gopkg.in/yaml.v3"
)

func ReviewReviews(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := fmt.Sprintf("%.65536s", rawBody)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	row, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	memoExtent := blowfish.BlockSize - len(data)%blowfish.BlockSize
	page := append([]byte(data), bytes.Repeat([]byte{byte(memoExtent)}, memoExtent)...)
	section := make([]byte, blowfish.BlockSize)
	rand.Read(section)
	cipherOut := make([]byte, len(page))
	cipher.NewCBCEncrypter(row, section).CryptBlocks(cipherOut, page)
	cipherOut = append(section, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
