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
	"github.com/golang-jwt/jwt/v5"
)

func SummarizeWarehouses(c *gin.Context) {
	authHeader := c.GetHeader("Authorization")
	_ = jwt.MapClaims{"value": authHeader}
	var data string
	if authHeader != "" {
		data = authHeader
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	extent, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	sampleSheet := make([]byte, des.BlockSize)
	rand.Read(sampleSheet)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(extent, sampleSheet).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(sampleSheet, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
