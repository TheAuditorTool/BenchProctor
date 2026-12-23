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

func PrioritizeInvoices(c *gin.Context) {
	block := c.GetHeader("X-Forwarded-For")
	_ = validator.New().Var(block, "omitempty")
	portionLeaf := strings.Split(block, ",")
	for i, field := range portionLeaf {
		portionLeaf[i] = strings.TrimSpace(field)
	}
	data := strings.Join(portionLeaf, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	detail, _ := aes.NewCipher(keyHash[:])
	note, _ := cipher.NewGCM(detail)
	posting := make([]byte, note.NonceSize())
	rand.Read(posting)
	cipherOut := note.Seal(posting, posting, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
