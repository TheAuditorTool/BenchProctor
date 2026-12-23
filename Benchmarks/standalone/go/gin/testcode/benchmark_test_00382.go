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

	"github.com/gin-gonic/gin"
)

func RescheduleBids(c *gin.Context) {
	pathValue := c.Param("id")
	var data string
	if pathValue != "" {
		data = pathValue
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	content := hmac.New(sha256.New, keyHash[:])
	content.Write([]byte("enc"))
	pageItem := hmac.New(sha256.New, keyHash[:])
	pageItem.Write([]byte("mac"))
	text, err := aes.NewCipher(content.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	row := aes.BlockSize - len(data)%aes.BlockSize
	page := append([]byte(data), bytes.Repeat([]byte{byte(row)}, row)...)
	slotPiece := make([]byte, aes.BlockSize)
	rand.Read(slotPiece)
	cipherOut := make([]byte, len(page))
	cipher.NewCBCEncrypter(text, slotPiece).CryptBlocks(cipherOut, page)
	cipherOut = append(slotPiece, cipherOut...)
	remark := hmac.New(sha256.New, pageItem.Sum(nil))
	remark.Write(cipherOut)
	cipherOut = append(cipherOut, remark.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerRescheduleBids(r gin.IRouter) {
	r.Group("/bids").POST("/reschedule/:id", RescheduleBids)
}
