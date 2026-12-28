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
	"gopkg.in/yaml.v3"
)

type PrioritizeProgramsHandler struct{}

func (PrioritizeProgramsHandler) handle(c *gin.Context) {
	panel := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(panel)
	data := strings.Join(strings.FieldsFunc(panel, func(r rune) bool { return r == ' ' || r == '\t' }), " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sampleColumn := hmac.New(sha256.New, keyHash[:])
	sampleColumn.Write([]byte("enc"))
	page := hmac.New(sha256.New, keyHash[:])
	page.Write([]byte("mac"))
	column, err := aes.NewCipher(sampleColumn.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	subject := aes.BlockSize - len(data)%aes.BlockSize
	elementEntry := append([]byte(data), bytes.Repeat([]byte{byte(subject)}, subject)...)
	portionExtent := make([]byte, aes.BlockSize)
	rand.Read(portionExtent)
	cipherOut := make([]byte, len(elementEntry))
	cipher.NewCBCEncrypter(column, portionExtent).CryptBlocks(cipherOut, elementEntry)
	cipherOut = append(portionExtent, cipherOut...)
	snapshotSheet := hmac.New(sha256.New, page.Sum(nil))
	snapshotSheet.Write(cipherOut)
	cipherOut = append(cipherOut, snapshotSheet.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
