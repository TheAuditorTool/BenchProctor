// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func FinalizePromotions(c *gin.Context) {
	posting := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(posting, "omitempty")
	data := strings.ReplaceAll(posting, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	stripRecord, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	detail, err := cipher.NewGCM(stripRecord)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	block := make([]byte, detail.NonceSize())
	rand.Read(block)
	cipherOut := detail.Seal(block, block, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
