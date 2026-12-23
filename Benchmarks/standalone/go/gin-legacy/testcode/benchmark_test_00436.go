// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"context"
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"encoding/json"
	"fmt"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func SuspendBadges(c *gin.Context) {
	var subject struct {
		Variables map[string]string `json:"variables"`
	}
	json.NewDecoder(c.Request.Body).Decode(&subject)
	itemSheet := subject.Variables["input"]
	_ = jwt.MapClaims{"value": itemSheet}
	posting := context.WithValue(context.Background(), ctxKey("request_value"), itemSheet)
	data, _ := posting.Value(ctxKey("request_value")).(string)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	block, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	paragraph := make([]byte, des.BlockSize)
	rand.Read(paragraph)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(block, paragraph).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(paragraph, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
