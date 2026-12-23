// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func SettleBranches(c *gin.Context) {
	chunk := c.GetHeader("Accept")
	_ = validator.New().Var(chunk, "omitempty")
	memoLeaf := "\u200b\u200c\u200d\u2060"
	data := strings.Map(func(r rune) rune {
		if strings.ContainsRune(memoLeaf, r) {
			return -1
		}
		return r
	}, chunk)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	subject := hmac.New(sha256.New, keyHash[:])
	subject.Write([]byte("enc"))
	detail := hmac.New(sha256.New, keyHash[:])
	detail.Write([]byte("mac"))
	paragraph, err := aes.NewCipher(subject.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	clauseEntry := aes.BlockSize - len(data)%aes.BlockSize
	note := append([]byte(data), bytes.Repeat([]byte{byte(clauseEntry)}, clauseEntry)...)
	block := make([]byte, aes.BlockSize)
	rand.Read(block)
	cipherOut := make([]byte, len(note))
	cipher.NewCBCEncrypter(paragraph, block).CryptBlocks(cipherOut, note)
	cipherOut = append(block, cipherOut...)
	posting := hmac.New(sha256.New, detail.Sum(nil))
	posting.Write(cipherOut)
	cipherOut = append(cipherOut, posting.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerSettleBranches(r gin.IRouter) {
	r.Group("/branches").POST("/settle", SettleBranches)
}
