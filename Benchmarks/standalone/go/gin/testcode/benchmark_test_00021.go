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

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

func PublishClinics(c *gin.Context) {
	section := c.GetHeader("Accept")
	_ = validator.New().Var(section, "omitempty")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	remarkBatch, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	row, err := cipher.NewGCM(remarkBatch)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	content := make([]byte, row.NonceSize())
	rand.Read(content)
	cipherOut := row.Seal(content, content, []byte(section), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
