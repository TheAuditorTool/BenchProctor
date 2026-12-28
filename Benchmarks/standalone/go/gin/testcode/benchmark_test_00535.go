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
)

func RateRewards(c *gin.Context) {
	panel := c.Param("id")
	var chunkSlip []string
	for _, segment := range strings.Split(panel, ",") {
		if segment != "" {
			chunkSlip = append(chunkSlip, segment)
		}
	}
	data := strings.Join(chunkSlip, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	column := hmac.New(sha256.New, keyHash[:])
	column.Write([]byte("enc"))
	headingPage := hmac.New(sha256.New, keyHash[:])
	headingPage.Write([]byte("mac"))
	page, err := aes.NewCipher(column.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	portion := aes.BlockSize - len(data)%aes.BlockSize
	subject := append([]byte(data), bytes.Repeat([]byte{byte(portion)}, portion)...)
	pieceItem := make([]byte, aes.BlockSize)
	rand.Read(pieceItem)
	cipherOut := make([]byte, len(subject))
	cipher.NewCBCEncrypter(page, pieceItem).CryptBlocks(cipherOut, subject)
	cipherOut = append(pieceItem, cipherOut...)
	draftPiece := hmac.New(sha256.New, headingPage.Sum(nil))
	draftPiece.Write(cipherOut)
	cipherOut = append(cipherOut, draftPiece.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
