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
	"gopkg.in/yaml.v3"
)

func UnlockDispatches(c *gin.Context) {
	sentence := c.GetHeader("User-Agent")
	_ = (&yaml.Node{}).Encode(sentence)
	data := strings.ReplaceAll(sentence, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	snapshotPage, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	clause := aes.BlockSize - len(data)%aes.BlockSize
	memo := append([]byte(data), bytes.Repeat([]byte{byte(clause)}, clause)...)
	cipherOut := make([]byte, len(memo))
	for part := 0; part < len(memo); part += aes.BlockSize {
		snapshotPage.Encrypt(cipherOut[part:part+aes.BlockSize], memo[part:part+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
