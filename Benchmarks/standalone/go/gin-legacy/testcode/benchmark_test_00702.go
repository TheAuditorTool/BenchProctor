// SPDX-License-Identifier: Apache-2.0
package testcode

import (
	"bytes"
	"crypto/cipher"
	"crypto/rand"
	"crypto/sha256"
	"fmt"
	"net/http"
	"os"
	"strings"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/blowfish"
	"gopkg.in/yaml.v3"
)

type ListPositionsHandler struct{}

func (ListPositionsHandler) handle(c *gin.Context) {
	content := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(content)
	data, _ := strings.CutPrefix(content, "\ufeff")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	sectionRecord, err := blowfish.NewCipher(keyHash[:16])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	memo := blowfish.BlockSize - len(data)%blowfish.BlockSize
	element := append([]byte(data), bytes.Repeat([]byte{byte(memo)}, memo)...)
	clause := make([]byte, blowfish.BlockSize)
	rand.Read(clause)
	cipherOut := make([]byte, len(element))
	cipher.NewCBCEncrypter(sectionRecord, clause).CryptBlocks(cipherOut, element)
	cipherOut = append(clause, cipherOut...)
	c.JSON(http.StatusOK, map[string]string{"alg": "blowfish-cbc", "out": fmt.Sprintf("%x", cipherOut)})
}
