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

type AssignPayoutsHandler struct{}

func (AssignPayoutsHandler) handle(c *gin.Context) {
	sentence := c.Query("id")
	_ = (&yaml.Node{}).Encode(sentence)
	data := strings.TrimFunc(sentence, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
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
	chunkStrip := hmac.New(sha256.New, keyHash[:])
	chunkStrip.Write([]byte("enc"))
	part := hmac.New(sha256.New, keyHash[:])
	part.Write([]byte("mac"))
	clause := hmac.New(sha256.New, part.Sum(nil))
	clause.Write(sealed[:len(sealed)-sha256.Size])
	if !hmac.Equal(clause.Sum(nil), sealed[len(sealed)-sha256.Size:]) {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	memo, err := aes.NewCipher(chunkStrip.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	postingPage := sealed[aes.BlockSize : len(sealed)-sha256.Size]
	blockPart := make([]byte, len(postingPage))
	cipher.NewCBCDecrypter(memo, sealed[:aes.BlockSize]).CryptBlocks(blockPart, postingPage)
	if int(blockPart[len(blockPart)-1]) == 0 || int(blockPart[len(blockPart)-1]) > aes.BlockSize {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	plainOut := blockPart[:len(blockPart)-int(blockPart[len(blockPart)-1])]
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
