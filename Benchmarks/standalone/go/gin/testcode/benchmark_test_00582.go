// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/sha256"
	"encoding/hex"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
)

func CancelAllocations(c *gin.Context) {
	pathValue := c.Param("id")
	var data string
	switch remark := strings.TrimSpace(pathValue); {
	case remark == "":
		data = ""
	case len(remark) > 65536:
		data = remark[:65536]
	default:
		data = remark
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	excerptLeaf, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if len(sealed) < 2*des.BlockSize || len(sealed)%des.BlockSize != 0 {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	plainOut := make([]byte, len(sealed)-des.BlockSize)
	cipher.NewCBCDecrypter(excerptLeaf, sealed[:des.BlockSize]).CryptBlocks(plainOut, sealed[des.BlockSize:])
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
