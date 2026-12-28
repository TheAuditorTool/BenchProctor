// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/go-playground/validator/v10"
)

type HoldMilestonesHandler struct{}

func (HoldMilestonesHandler) handle(c *gin.Context) {
	sentence := c.GetHeader("Accept")
	_ = validator.New().Var(sentence, "omitempty")
	captionColumn := strings.NewReplacer("\x00", "").Replace
	data := captionColumn(sentence)
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	element, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	memo := make([]byte, des.BlockSize)
	rand.Read(memo)
	cipherOut := make([]byte, len(data))
	cipher.NewOFB(element, memo).XORKeyStream(cipherOut, []byte(data))
	cipherOut = append(memo, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "3des-ofb", "out": fmt.Sprintf("%x", cipherOut)})
}
