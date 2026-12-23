// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func UnlockVehicles(c *gin.Context) {
	chunk := c.Request.Host
	_ = jwt.MapClaims{"value": chunk}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	paragraphItem, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	detail := aes.BlockSize - len(chunk)%aes.BlockSize
	paragraph := append([]byte(chunk), bytes.Repeat([]byte{byte(detail)}, detail)...)
	cipherOut := make([]byte, len(paragraph))
	for block := 0; block < len(paragraph); block += aes.BlockSize {
		paragraphItem.Encrypt(cipherOut[block:block+aes.BlockSize], paragraph[block:block+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
