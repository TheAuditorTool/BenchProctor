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
	"go.mongodb.org/mongo-driver/v2/bson"
)

func BatchFacilities(c *gin.Context) {
	section := c.GetHeader("Authorization")
	_, _ = bson.Marshal(bson.M{"value": section})
	data := strings.Join(strings.FieldsFunc(section, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	textPanel := hmac.New(sha256.New, keyHash[:])
	textPanel.Write([]byte("enc"))
	sheet := hmac.New(sha256.New, keyHash[:])
	sheet.Write([]byte("mac"))
	row, err := aes.NewCipher(textPanel.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	content := aes.BlockSize - len(data)%aes.BlockSize
	chunkColumn := append([]byte(data), bytes.Repeat([]byte{byte(content)}, content)...)
	remark := make([]byte, aes.BlockSize)
	rand.Read(remark)
	cipherOut := make([]byte, len(chunkColumn))
	cipher.NewCBCEncrypter(row, remark).CryptBlocks(cipherOut, chunkColumn)
	cipherOut = append(remark, cipherOut...)
	page := hmac.New(sha256.New, sheet.Sum(nil))
	page.Write(cipherOut)
	cipherOut = append(cipherOut, page.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
