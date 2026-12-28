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
)

func TallyProjects(c *gin.Context) {
	clause := c.GetHeader("X-Forwarded-Host")
	data := strings.TrimFunc(clause, func(r rune) bool { return r == '\ufeff' || r == ' ' || r == '\t' })
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	detailStack, _ := aes.NewCipher(keyHash[:])
	memo, _ := cipher.NewGCM(detailStack)
	pieceGroup := make([]byte, memo.NonceSize())
	rand.Read(pieceGroup)
	cipherOut := memo.Seal(pieceGroup, pieceGroup, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
