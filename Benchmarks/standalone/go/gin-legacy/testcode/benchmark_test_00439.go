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

func MergePrices(c *gin.Context) {
	memo := c.Request.Header.Values("X-Tag")
	var draftSlip string
	if len(memo) > 0 {
		draftSlip = memo[0]
	}
	_ = jwt.MapClaims{"value": draftSlip}
	var data string
	switch clause := strings.TrimSpace(draftSlip); {
	case clause == "":
		data = ""
	case len(clause) > 65536:
		data = clause[:65536]
	default:
		data = clause
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sentence, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	part := aes.BlockSize - len(data)%aes.BlockSize
	recordExtent := append([]byte(data), bytes.Repeat([]byte{byte(part)}, part)...)
	cipherOut := make([]byte, len(recordExtent))
	for content := 0; content < len(recordExtent); content += aes.BlockSize {
		sentence.Encrypt(cipherOut[content:content+aes.BlockSize], recordExtent[content:content+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
