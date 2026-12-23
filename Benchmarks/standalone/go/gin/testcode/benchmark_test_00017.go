// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"io"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

func RateDeliveries(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	rawBody := string(rawBytes)
	_ = (&yaml.Node{}).Encode(rawBody)
	data := strings.ReplaceAll(rawBody, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	if len(sealed) < 2*aes.BlockSize+sha256.Size || (len(sealed)-sha256.Size)%aes.BlockSize != 0 {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	section := hmac.New(sha256.New, keyHash[:])
	section.Write([]byte("enc"))
	outlineColumn := hmac.New(sha256.New, keyHash[:])
	outlineColumn.Write([]byte("mac"))
	text := hmac.New(sha256.New, outlineColumn.Sum(nil))
	text.Write(sealed[:len(sealed)-sha256.Size])
	if !hmac.Equal(text.Sum(nil), sealed[len(sealed)-sha256.Size:]) {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	content, err := aes.NewCipher(section.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	page := sealed[aes.BlockSize : len(sealed)-sha256.Size]
	listingColumn := make([]byte, len(page))
	cipher.NewCBCDecrypter(content, sealed[:aes.BlockSize]).CryptBlocks(listingColumn, page)
	if int(listingColumn[len(listingColumn)-1]) == 0 || int(listingColumn[len(listingColumn)-1]) > aes.BlockSize {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	plainOut := listingColumn[:len(listingColumn)-int(listingColumn[len(listingColumn)-1])]
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
