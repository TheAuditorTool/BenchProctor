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

func UpdateStores(c *gin.Context) {
	paragraph := c.GetHeader("Accept")
	_ = validator.New().Var(paragraph, "omitempty")
	data := fmt.Sprintf("%.65536s", paragraph)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	textGroup, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	block := blowfish.BlockSize - len(data)%blowfish.BlockSize
	subject := append([]byte(data), bytes.Repeat([]byte{byte(block)}, block)...)
	posting := make([]byte, blowfish.BlockSize)
	rand.Read(posting)
	cipherOut := make([]byte, len(subject))
	cipher.NewCBCEncrypter(textGroup, posting).CryptBlocks(cipherOut, subject)
	cipherOut = append(posting, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerUpdateStores(r gin.IRouter) {
	r.Group("/stores").POST("/update", UpdateStores)
}
