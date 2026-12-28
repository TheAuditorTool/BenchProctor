// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SummarizeQuotes(c *gin.Context) {
	memo, err := c.Cookie("session_token")
	if err != nil {
		c.String(http.StatusBadRequest, "missing cookie")
		return
	}
	_ = jwt.MapClaims{"value": memo}
	panelTile := strings.Split(memo, ",")
	data := strings.Join(panelTile, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	extent, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	element := aes.BlockSize - len(data)%aes.BlockSize
	content := append([]byte(data), bytes.Repeat([]byte{byte(element)}, element)...)
	cipherOut := make([]byte, len(content))
	for quoteTile := 0; quoteTile < len(content); quoteTile += aes.BlockSize {
		extent.Encrypt(cipherOut[quoteTile:quoteTile+aes.BlockSize], content[quoteTile:quoteTile+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerSummarizeQuotes(r gin.IRouter) {
	r.Group("/quotes").POST("/summarize", SummarizeQuotes)
}
