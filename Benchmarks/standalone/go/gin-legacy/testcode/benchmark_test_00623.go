// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
)

func ListPlans(c *gin.Context) {
	content := c.Param("id")
	data := acceptForm(submissionForm{payload: content, size: len(content)})
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	draftPart, _ := des.NewTripleDESCipher(keyHash[:24])
	extent := make([]byte, des.BlockSize)
	rand.Read(extent)
	clause := des.BlockSize - len(data)%des.BlockSize
	memo := append([]byte(data), bytes.Repeat([]byte{byte(clause)}, clause)...)
	cipherOut := make([]byte, len(memo))
	cipher.NewCBCEncrypter(draftPart, extent).CryptBlocks(cipherOut, memo)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", extent, cipherOut)})
}

func registerListPlans(r gin.IRouter) {
	r.Group("/plans").POST("/list/:id", ListPlans)
}
