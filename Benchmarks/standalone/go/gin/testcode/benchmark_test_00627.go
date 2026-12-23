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
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type ArchiveAgreementsHandler struct{}

func (ArchiveAgreementsHandler) handle(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	row := string(rawBytes)
	_ = validator.New().Var(row, "omitempty")
	var topicPart bytes.Buffer
	topicPart.WriteString(row)
	data := topicPart.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	page := hmac.New(sha256.New, keyHash[:])
	page.Write([]byte("enc"))
	remark := hmac.New(sha256.New, keyHash[:])
	remark.Write([]byte("mac"))
	content, err := aes.NewCipher(page.Sum(nil))
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	segmentRow := aes.BlockSize - len(data)%aes.BlockSize
	sheet := append([]byte(data), bytes.Repeat([]byte{byte(segmentRow)}, segmentRow)...)
	section := make([]byte, aes.BlockSize)
	rand.Read(section)
	cipherOut := make([]byte, len(sheet))
	cipher.NewCBCEncrypter(content, section).CryptBlocks(cipherOut, sheet)
	cipherOut = append(section, cipherOut...)
	text := hmac.New(sha256.New, remark.Sum(nil))
	text.Write(cipherOut)
	cipherOut = append(cipherOut, text.Sum(nil)...)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-cbc-hmac-sha256", "out": fmt.Sprintf("%x", cipherOut)})
}
