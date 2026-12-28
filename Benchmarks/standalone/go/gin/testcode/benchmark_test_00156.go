// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type CancelEventsHandler struct{}

func (CancelEventsHandler) handle(c *gin.Context) {
	segment := c.Query("id")
	_ = (&yaml.Node{}).Encode(segment)
	data := segment
	for strings.HasSuffix(data, " ") || strings.HasSuffix(data, "\t") {
		data = data[:len(data)-1]
	}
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
	topicSlip := hmac.New(sha256.New, keyHash[:])
	topicSlip.Write([]byte("enc"))
	subject := hmac.New(sha256.New, keyHash[:])
	subject.Write([]byte("mac"))
	portion := hmac.New(sha256.New, subject.Sum(nil))
	portion.Write(sealed[:len(sealed)-sha256.Size])
	if !hmac.Equal(portion.Sum(nil), sealed[len(sealed)-sha256.Size:]) {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	field, err := aes.NewCipher(topicSlip.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	titleRow := sealed[aes.BlockSize : len(sealed)-sha256.Size]
	cellExtent := make([]byte, len(titleRow))
	cipher.NewCBCDecrypter(field, sealed[:aes.BlockSize]).CryptBlocks(cellExtent, titleRow)
	if int(cellExtent[len(cellExtent)-1]) == 0 || int(cellExtent[len(cellExtent)-1]) > aes.BlockSize {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	plainOut := cellExtent[:len(cellExtent)-int(cellExtent[len(cellExtent)-1])]
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
