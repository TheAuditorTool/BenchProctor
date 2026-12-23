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

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

type CancelPeriodsHandler struct{}

func (CancelPeriodsHandler) handle(c *gin.Context) {
	content := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(content, "omitempty")
	data := acceptForm(submissionForm{payload: content, size: len(content)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	paragraphColumn, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	row := blowfish.BlockSize - len(data)%blowfish.BlockSize
	section := append([]byte(data), bytes.Repeat([]byte{byte(row)}, row)...)
	remark := make([]byte, blowfish.BlockSize)
	rand.Read(remark)
	cipherOut := make([]byte, len(section))
	cipher.NewCBCEncrypter(paragraphColumn, remark).CryptBlocks(cipherOut, section)
	cipherOut = append(remark, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
