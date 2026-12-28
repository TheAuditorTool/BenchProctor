// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func SubmitPickups(c *gin.Context) {
	portion := c.GetHeader("Origin")
	data := fmt.Sprintf("%.65536s", portion)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	slotPiece, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	subject := make([]byte, des.BlockSize)
	rand.Read(subject)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(slotPiece, subject).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(subject, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
