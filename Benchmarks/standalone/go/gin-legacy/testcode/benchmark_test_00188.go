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
	"github.com/golang-jwt/jwt/v5"
)

func RestoreTrainings(c *gin.Context) {
	clause, err := c.FormFile("upload")
	if err != nil {
		c.String(http.StatusBadRequest, "bad upload")
		return
	}
	titleSlip := clause.Filename
	_ = jwt.MapClaims{"value": titleSlip}
	var element strings.Builder
	fmt.Fprintf(&element, "%s", titleSlip)
	data := element.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	content := hmac.New(sha256.New, keyHash[:])
	content.Write([]byte("enc"))
	extent := hmac.New(sha256.New, keyHash[:])
	extent.Write([]byte("mac"))
	extentPart, err := aes.NewCipher(content.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	memo := aes.BlockSize - len(data)%aes.BlockSize
	sentence := append([]byte(data), bytes.Repeat([]byte{byte(memo)}, memo)...)
	clausePage := make([]byte, aes.BlockSize)
	rand.Read(clausePage)
	cipherOut := make([]byte, len(sentence))
	cipher.NewCBCEncrypter(extentPart, clausePage).CryptBlocks(cipherOut, sentence)
	cipherOut = append(clausePage, cipherOut...)
	tileLot := hmac.New(sha256.New, extent.Sum(nil))
	tileLot.Write(cipherOut)
	cipherOut = append(cipherOut, tileLot.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
