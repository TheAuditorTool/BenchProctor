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
	"strconv"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

type ConfirmAllocationsHandler struct{}

func (ConfirmAllocationsHandler) handle(c *gin.Context) {
	portion := c.GetHeader("Authorization")
	_, _ = bson.Marshal(bson.M{"value": portion})
	data, err := strconv.Unquote(portion)
	if err != nil {
		data = portion
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	paragraphPart, _ := des.NewTripleDESCipher(keyHash[:24])
	column := make([]byte, des.BlockSize)
	rand.Read(column)
	field := des.BlockSize - len(data)%des.BlockSize
	panel := append([]byte(data), bytes.Repeat([]byte{byte(field)}, field)...)
	cipherOut := make([]byte, len(panel))
	cipher.NewCBCEncrypter(paragraphPart, column).CryptBlocks(cipherOut, panel)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", column, cipherOut)})
}
