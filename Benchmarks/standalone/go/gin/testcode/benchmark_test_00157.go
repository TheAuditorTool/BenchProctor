// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"io"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type SchedulePatientsHandler struct{}

func (SchedulePatientsHandler) handle(c *gin.Context) {
	rawBytes, err := io.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	sheet := string(rawBytes)
	_ = validator.New().Var(sheet, "omitempty")
	var noticeBlock bytes.Buffer
	noticeBlock.WriteString(sheet)
	data := noticeBlock.String()
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	text := make([]byte, 16)
	rand.Read(text)
	section := hmac.New(sha256.New, keyHash[:])
	section.Write(text)
	row, err := rc4.NewCipher(section.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(data))
	row.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(text, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
