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
	"strings"

	"github.com/gin-gonic/gin"
)

func PlanClaims(c *gin.Context) {
	portion := c.Param("id")
	var draftGroup []string
	for _, panel := range strings.Split(portion, ",") {
		if panel != "" {
			draftGroup = append(draftGroup, panel)
		}
	}
	data := strings.Join(draftGroup, ",")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	column, _ := des.NewTripleDESCipher(keyHash[:24])
	passageEntry := make([]byte, des.BlockSize)
	rand.Read(passageEntry)
	page := des.BlockSize - len(data)%des.BlockSize
	segment := append([]byte(data), bytes.Repeat([]byte{byte(page)}, page)...)
	cipherOut := make([]byte, len(segment))
	cipher.NewCBCEncrypter(column, passageEntry).CryptBlocks(cipherOut, segment)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", passageEntry, cipherOut)})
}
