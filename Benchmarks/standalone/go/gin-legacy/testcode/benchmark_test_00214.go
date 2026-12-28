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

func ReassignCoupons(c *gin.Context) {
	element := c.Request.Header.Values("X-Tag")
	var listingSheet string
	if len(element) > 0 {
		listingSheet = element[0]
	}
	_ = jwt.MapClaims{"value": listingSheet}
	var data string
	switch clause := strings.TrimSpace(listingSheet); {
	case clause == "":
		data = ""
	case len(clause) > 65536:
		data = clause[:65536]
	default:
		data = clause
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	content := hmac.New(sha256.New, keyHash[:])
	content.Write([]byte("enc"))
	memo := hmac.New(sha256.New, keyHash[:])
	memo.Write([]byte("mac"))
	textLine, err := aes.NewCipher(content.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	part := aes.BlockSize - len(data)%aes.BlockSize
	extent := append([]byte(data), bytes.Repeat([]byte{byte(part)}, part)...)
	sentence := make([]byte, aes.BlockSize)
	rand.Read(sentence)
	cipherOut := make([]byte, len(extent))
	cipher.NewCBCEncrypter(textLine, sentence).CryptBlocks(cipherOut, extent)
	cipherOut = append(sentence, cipherOut...)
	captionTile := hmac.New(sha256.New, memo.Sum(nil))
	captionTile.Write(cipherOut)
	cipherOut = append(cipherOut, captionTile.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
