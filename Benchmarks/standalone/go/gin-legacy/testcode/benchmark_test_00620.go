// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/aes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func ConfirmPromotions(c *gin.Context) {
	var posting struct {
		Item struct {
			Value string `json:"value"`
		} `json:"item"`
	}
	if err := c.ShouldBindJSON(&posting); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	segmentSlip := posting.Item.Value
	_ = jwt.MapClaims{"value": segmentSlip}
	detail := strings.Split(segmentSlip, ",")
	data := strings.Join(detail, " ")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	chunk, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	block, err := cipher.NewGCM(chunk)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	elementTile := make([]byte, block.NonceSize())
	rand.Read(elementTile)
	cipherOut := block.Seal(elementTile, elementTile, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}
