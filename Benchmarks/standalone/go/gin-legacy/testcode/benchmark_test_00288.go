// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/blowfish"
)

func TrackPackages(c *gin.Context) {
	var reqBody struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&reqBody); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	jsonValue := reqBody.Payload
	_ = jwt.MapClaims{"value": jsonValue}
	toPlainSpace := func(r rune) rune {
		if r == '\u00a0' || r == '\u202f' {
			return ' '
		}
		return r
	}
	data := strings.Map(toPlainSpace, jsonValue)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	archiveBlock, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	padLen := blowfish.BlockSize - len(data)%blowfish.BlockSize
	ptext := append([]byte(data), bytes.Repeat([]byte{byte(padLen)}, padLen)...)
	iv := make([]byte, blowfish.BlockSize)
	rand.Read(iv)
	cipherOut := make([]byte, len(ptext))
	cipher.NewCBCEncrypter(archiveBlock, iv).CryptBlocks(cipherOut, ptext)
	cipherOut = append(iv, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerTrackPackages(r gin.IRouter) {
	r.Group("/packages").POST("/track", TrackPackages)
}
