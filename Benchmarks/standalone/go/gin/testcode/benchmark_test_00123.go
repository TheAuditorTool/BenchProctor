// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func TallyLocations(c *gin.Context) {
	sheet := c.GetHeader("Accept")
	_ = validator.New().Var(sheet, "omitempty")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sentencePanel := make([]byte, 16)
	rand.Read(sentencePanel)
	row := hmac.New(sha256.New, keyHash[:])
	row.Write(sentencePanel)
	content, err := rc4.NewCipher(row.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(sheet))
	content.XORKeyStream(cipherOut, []byte(sheet))
	cipherOut = append(sentencePanel, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
