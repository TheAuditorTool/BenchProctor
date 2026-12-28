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

type BatchRatingsHandler struct{}

func (BatchRatingsHandler) handle(c *gin.Context) {
	extent := c.Request.Host
	_ = jwt.MapClaims{"value": extent}
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	remarkGroup := make([]byte, 16)
	rand.Read(remarkGroup)
	sentence := hmac.New(sha256.New, keyHash[:])
	sentence.Write(remarkGroup)
	clause, err := rc4.NewCipher(sentence.Sum(nil)[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	cipherOut := make([]byte, len(extent))
	clause.XORKeyStream(cipherOut, []byte(extent))
	cipherOut = append(remarkGroup, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "rc4", "out": fmt.Sprintf("%x", cipherOut)})
}
