// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"crypto/cipher"
	"crypto/des"
	"crypto/sha256"
	"encoding/hex"
	"io/ioutil"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"gopkg.in/yaml.v3"
)

type ApproveCouponsHandler struct{}

func (ApproveCouponsHandler) handle(c *gin.Context) {
	chunk, err := ioutil.ReadAll(c.Request.Body)
	if err != nil {
		c.String(http.StatusBadRequest, "bad request")
		return
	}
	portionLeaf := string(chunk)
	_ = (&yaml.Node{}).Encode(portionLeaf)
	data := strings.ReplaceAll(portionLeaf, "\x00", "")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sealed, err := hex.DecodeString(data)
	if err != nil {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	paragraph, err := des.NewTripleDESCipher(keyHash[:24])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	if len(sealed) < 2*des.BlockSize || len(sealed)%des.BlockSize != 0 {
		c.String(http.StatusBadRequest, "malformed token")
		return
	}
	plainOut := make([]byte, len(sealed)-des.BlockSize)
	cipher.NewCBCDecrypter(paragraph, sealed[:des.BlockSize]).CryptBlocks(plainOut, sealed[des.BlockSize:])
	c.JSON(http.StatusOK, map[string]string{"plain": string(plainOut)})
}
