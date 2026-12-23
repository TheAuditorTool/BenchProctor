// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"net/url"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

func RescheduleFulfillments(c *gin.Context) {
	block := c.PostForm("multipart_field")
	_ = validator.New().Var(block, "omitempty")
	data, _ := url.QueryUnescape(block)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	segmentSlip, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	note := blowfish.BlockSize - len(data)%blowfish.BlockSize
	posting := append([]byte(data), bytes.Repeat([]byte{byte(note)}, note)...)
	chunk := make([]byte, blowfish.BlockSize)
	rand.Read(chunk)
	cipherOut := make([]byte, len(posting))
	cipher.NewCBCEncrypter(segmentSlip, chunk).CryptBlocks(cipherOut, posting)
	cipherOut = append(chunk, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
