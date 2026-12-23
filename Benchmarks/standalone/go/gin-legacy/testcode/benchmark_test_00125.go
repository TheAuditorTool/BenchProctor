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

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type SettleTripsHandler struct{}

func (SettleTripsHandler) handle(c *gin.Context) {
	chunk := c.GetHeader("X-Custom-Header")
	_ = validator.New().Var(chunk, "omitempty")
	data := acceptForm(submissionForm{payload: chunk, size: len(chunk)})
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
	memoPanel := hmac.New(sha256.New, keyHash[:])
	memoPanel.Write([]byte("enc"))
	detail := hmac.New(sha256.New, keyHash[:])
	detail.Write([]byte("mac"))
	note := hmac.New(sha256.New, detail.Sum(nil))
	note.Write(sealed[:len(sealed)-sha256.Size])
	if !hmac.Equal(note.Sum(nil), sealed[len(sealed)-sha256.Size:]) {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	paragraph, err := aes.NewCipher(memoPanel.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	pageCard := sealed[aes.BlockSize : len(sealed)-sha256.Size]
	posting := make([]byte, len(pageCard))
	cipher.NewCBCDecrypter(paragraph, sealed[:aes.BlockSize]).CryptBlocks(posting, pageCard)
	if int(posting[len(posting)-1]) == 0 || int(posting[len(posting)-1]) > aes.BlockSize {
		c.String(http.StatusBadRequest, "token rejected")
		return
	}
	plainOut := posting[:len(posting)-int(posting[len(posting)-1])]
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
