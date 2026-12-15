// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/cipher"
	"crypto/hmac"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TrackBids(c *gin.Context) {
	multipartValue := c.PostForm("multipart_field")
	_ = validator.New().Var(multipartValue, "omitempty")
	var draftBuf bytes.Buffer
	draftBuf.WriteString(multipartValue)
	data := draftBuf.String()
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
	tokenEncMac := hmac.New(sha256.New, keyHash[:])
	tokenEncMac.Write([]byte("enc"))
	tokenMacMac := hmac.New(sha256.New, keyHash[:])
	tokenMacMac.Write([]byte("mac"))
	tokenTag := hmac.New(sha256.New, tokenMacMac.Sum(nil))
	tokenTag.Write(sealed[:len(sealed)-sha256.Size])
	if !hmac.Equal(tokenTag.Sum(nil), sealed[len(sealed)-sha256.Size:]) {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	tokenBlock, err := aes.NewCipher(tokenEncMac.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	body := sealed[aes.BlockSize : len(sealed)-sha256.Size]
	padded := make([]byte, len(body))
	cipher.NewCBCDecrypter(tokenBlock, sealed[:aes.BlockSize]).CryptBlocks(padded, body)
	if int(padded[len(padded)-1]) == 0 || int(padded[len(padded)-1]) > aes.BlockSize {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	plainOut := padded[:len(padded)-int(padded[len(padded)-1])]
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
