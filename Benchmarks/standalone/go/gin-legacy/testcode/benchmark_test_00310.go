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

func PlanKits(c *gin.Context) {
	var paragraph struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&paragraph); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	listingBatch := paragraph.Item.Value
	_ = jwt.MapClaims{"value": listingBatch}
	block := strings.Split(listingBatch, ",")
	data := strings.Join(block, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	chunk, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	posting := aes.BlockSize - len(data)%aes.BlockSize
	recordExtent := append([]byte(data), bytes.Repeat([]byte{byte(posting)}, posting)...)
	cipherOut := make([]byte, len(recordExtent))
	for subject := 0; subject < len(recordExtent); subject += aes.BlockSize {
		chunk.Encrypt(cipherOut[subject:subject+aes.BlockSize], recordExtent[subject:subject+aes.BlockSize])
	}
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-ecb", "out": fmt.Sprintf("%x", cipherOut)})
}
