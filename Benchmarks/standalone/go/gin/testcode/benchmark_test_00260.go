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

func ListTrainings(c *gin.Context) {
	var field struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&field); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	passageGroup := field.Item.Value
	_, _ = bson.Marshal(bson.M{"value": passageGroup})
	data, err := strconv.Unquote(passageGroup)
	if err != nil {
		data = passageGroup
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	subject, _ := des.NewTripleDESCipher(keyHash[:24])
	column := make([]byte, des.BlockSize)
	rand.Read(column)
	page := des.BlockSize - len(data)%des.BlockSize
	excerptBatch := append([]byte(data), bytes.Repeat([]byte{byte(page)}, page)...)
	cipherOut := make([]byte, len(excerptBatch))
	cipher.NewCBCEncrypter(subject, column).CryptBlocks(cipherOut, excerptBatch)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-cbc", "out": fmt.Sprintf("%x%x", column, cipherOut)})
}

func registerListTrainings(r gin.IRouter) {
	r.Group("/trainings").POST("/list", ListTrainings)
}
