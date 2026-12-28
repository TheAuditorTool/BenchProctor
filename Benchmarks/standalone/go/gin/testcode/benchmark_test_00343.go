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
	"github.com/go-playground/validator/v10"
	"golang.org/x/crypto/blowfish"
)

type PrioritizeCampaignsHandler struct{}

func (PrioritizeCampaignsHandler) handle(c *gin.Context) {
	field, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	entryItem := string(field)
	_ = validator.New().Var(entryItem, "omitempty")
	var data string
	if entryItem != "" {
		data = entryItem
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	subject, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	column := blowfish.BlockSize - len(data)%blowfish.BlockSize
	portion := append([]byte(data), bytes.Repeat([]byte{byte(column)}, column)...)
	postingItem := make([]byte, blowfish.BlockSize)
	rand.Read(postingItem)
	cipherOut := make([]byte, len(portion))
	cipher.NewCBCEncrypter(subject, postingItem).CryptBlocks(cipherOut, portion)
	cipherOut = append(postingItem, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
