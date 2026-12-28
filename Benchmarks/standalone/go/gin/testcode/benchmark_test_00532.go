// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/chacha20poly1305"
)

func DuplicateLots(c *gin.Context) {
	panel := c.GetHeader("Origin")
	data := fmt.Sprintf("%.65536s", panel)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	passageRow, err := chacha20poly1305.New(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	portion := make([]byte, passageRow.NonceSize())
	rand.Read(portion)
	cipherOut := passageRow.Seal(portion, portion, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "chacha20-poly1305", "out": fmt.Sprintf("%x", cipherOut)})
}
