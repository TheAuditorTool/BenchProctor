// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/rc4"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func CancelEvents(c *gin.Context) {
	var posting struct {
		Payload string `json:"payload"`
	}
	if err := c.ShouldBindJSON(&posting); err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	pageLine := posting.Payload
	_ = jwt.MapClaims{"value": pageLine}
	var data string
	if len(pageLine) > 0 {
		data = pageLine
	} else {
		data = "default"
	}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	paragraph := make([]byte, 16)
	rand.Read(paragraph)
	detail := hmac.New(sha256.New, keyHash[:])
	detail.Write(paragraph)
	block, err := rc4.NewCipher(detail.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(data))
	block.XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(paragraph, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
