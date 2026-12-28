// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/aes"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func ApproveEnrollments(c *gin.Context) {
	var column struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&column)
	captionGroup := column.Variables["input"]
	_, _ = bson.Marshal(bson.M{"value": captionGroup})
	data := strings.ReplaceAll(captionGroup, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	page, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	segment := aes.BlockSize - len(data)%aes.BlockSize
	field := append([]byte(data), bytes.Repeat([]byte{byte(segment)}, segment)...)
	cipherOut := make([]byte, len(field))
	for quoteLot := 0; quoteLot < len(field); quoteLot += aes.BlockSize {
		page.Encrypt(cipherOut[quoteLot:quoteLot+aes.BlockSize], field[quoteLot:quoteLot+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
