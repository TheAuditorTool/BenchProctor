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
	"gopkg.in/yaml.v3"
)

func ArchiveDeposits(c *gin.Context) {
	extent := c.PostForm("field")
	_ = (&yaml.Node{}).Encode(extent)
	data, _ := strings.CutPrefix(extent, "\ufeff")
	keyHash := sha256.Sum256([]byte(os.Getenv("DATA_ENC_KEY")))
	draftStack, err := aes.NewCipher(keyHash[:])
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	element, err := cipher.NewGCM(draftStack)
	if err != nil {
		c.String(http.StatusInternalServerError, err.Error())
		return
	}
	sentence := make([]byte, element.NonceSize())
	rand.Read(sentence)
	cipherOut := element.Seal(sentence, sentence, []byte(data), nil)
	c.JSON(http.StatusOK, map[string]string{"alg": "aes-gcm", "out": fmt.Sprintf("%x", cipherOut)})
}

func registerArchiveDeposits(r gin.IRouter) {
	r.Group("/deposits").POST("/archive", ArchiveDeposits)
}
